import { sitios as sitiosIniciales } from "./data/sitios";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useState, useRef, useEffect } from "react";
import FormularioSitio from "./components/FormularioSitio";
import TarjetaSitio from "./components/TarjetaSitio";
import NavBar from "./components/NavBar";

// Array de categorías disponibles para filtrar los sitios
const categorias = [
  "Todas",
  "Entretenimiento",
  "Programación",
  "Redes Sociales",
  "Streaming",
  "Arte",
  "Herramientas",
  "Guías y aprendizaje",
  "Favoritos",
];

function App() {
  // Estados
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");
  const [favoritos, setFavoritos] = useLocalStorage("favoritos", []);
  const [listaSitios, setListaSitios] = useLocalStorage(
    "sitios",
    sitiosIniciales,
  );
  const [esAdmin, setEsAdmin] = useState(false);
  const [sitioEditando, setSitioEditando] = useState(null);
  const controlesRef = useRef(null);
  const [mostrarNavBar, setMostrarNavBar] = useState(false);
  /////////////////////////////////////////////////////////////////////////////////
  const sitiosFiltrados = listaSitios.filter((sitio) => {
    const coincideNombre = sitio.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoriaActiva === "Todas" ||
      (categoriaActiva === "Favoritos" && favoritos.includes(sitio.id)) ||
      sitio.categorias.includes(categoriaActiva);

    return coincideNombre && coincideCategoria;
  });
  const alternarAdmin = () => {
    if (esAdmin) {
      setSitioEditando(null);
    }
    setEsAdmin(!esAdmin);
  };
  const toggleFavorito = (id) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  //CRUD DE SITIOS
  const agregarSitio = (nuevo) => {
    const nuevoId = Math.max(0, ...listaSitios.map((s) => s.id)) + 1;
    setListaSitios((prev) => [{ id: nuevoId, ...nuevo }, ...prev]);
  };

  const eliminarSitio = (id) => {
    if (!window.confirm("¿Eliminar este sitio?")) return;

    setListaSitios((prev) => prev.filter((sitio) => sitio.id !== id));
    setFavoritos((prev) => prev.filter((favorito) => favorito !== id));

    if (sitioEditando?.id === id) {
      setSitioEditando(null);
    }
  };
  const empezarEdicion = (sitio) => {
    setSitioEditando(sitio);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const guardarSitio = (datos) => {
    if (sitioEditando) {
      setListaSitios((prev) =>
        prev.map((s) => (s.id === sitioEditando.id ? { ...s, ...datos } : s)),
      );
      setSitioEditando(null);
    } else {
      agregarSitio(datos);
    }
  };

  const restablecerSitios = () => {
    if (
      !window.confirm(
        "¿Restablecer los datos originales? Se perderán tus cambios.",
      )
    )
      return;
    setListaSitios(sitiosIniciales);
    setFavoritos([]);
    setSitioEditando(null);
  };

  const categoriasDisponibles = categorias.filter(
    (c) => c !== "Todas" && c !== "Favoritos",
  );
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Visible solo cuando el bloque salió de la pantalla POR ARRIBA
      setMostrarNavBar(
        !entry.isIntersecting && entry.boundingClientRect.top < 0,
      );
    });

    observer.observe(controlesRef.current);
    return () => observer.disconnect();
  }, []);
  //FRONT QUE SE MOSTRARA EN PANTALLA//////////////////////////////////////////////////////////////////////////////////////////////////////////
  return (
    <>
      <NavBar
        visible={mostrarNavBar}
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onCategoria={setCategoriaActiva}
      />
      <div className="contenedor">
        <button
          onClick={alternarAdmin}
          className={`btn-admin ${esAdmin ? "activo" : ""}`}
        >
          {esAdmin ? "🚪 Salir del modo admin" : "🔧 Activar modo admin"}
        </button>

        {esAdmin && (
          <>
            <p className="aviso-demo">
              {"MODO DEMO: Los cambios se guardan solo en tu navegador. ‼️‼️‼️"}
            </p>
            <button className="btn-restablecer" onClick={restablecerSitios}>
              {"RESTABLECER TODOS LOS SITIOS"}
            </button>
          </>
        )}
        <h1>Páginas al Cuadrado</h1>

        <div ref={controlesRef} className="controles">
          {/* Campo de búsqueda | Input Controlado */}
          <input
            type="text"
            placeholder="Buscar páginas..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="buscador"
          />

          {/* Botones de categoria */}
          <div className="categorias">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                className={`btn-categoria ${categoria === categoriaActiva ? "activa" : ""}`}
                onClick={() => setCategoriaActiva(categoria)}
              >
                {categoria === "Favoritos" ? " Favoritos ♥️" : categoria}
              </button>
            ))}
          </div>
        </div>
        {esAdmin && (
          <FormularioSitio
            key={sitioEditando ? sitioEditando.id : "nuevo"}
            sitioInicial={sitioEditando}
            categoriasDisponibles={categoriasDisponibles}
            onGuardar={guardarSitio}
            onCancelar={() => setSitioEditando(null)}
          />
        )}

        {/* Renderizar la lista de sitios filtrados usando el componente TarjetaSitio */}
        <ul className="grilla">
          {sitiosFiltrados.map((sitio) => (
            <li key={sitio.id}>
              <TarjetaSitio
                sitio={sitio}
                esFavorito={favoritos.includes(sitio.id)}
                onToggleFavorito={toggleFavorito}
                onEliminarSitio={eliminarSitio}
                esAdmin={esAdmin}
                onEditar={empezarEdicion}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
