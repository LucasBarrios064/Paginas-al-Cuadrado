import { useState } from "react";

function normalizarUrl(texto) {
  const conProtocolo = /^https?:\/\//i.test(texto) ? texto : `https://${texto}`;
  try {
    const url = new URL(conProtocolo);
    const partes = url.hostname.split(".");
    const tieneDominio =
      partes.length >= 2 &&
      partes.every((parte) => parte !== "") &&
      partes[partes.length - 1].length >= 2;

    return tieneDominio ? url.href : null;
  } catch {
    return null;
  }
}

function FormularioSitio({
  categoriasDisponibles,
  onGuardar,
  sitioInicial,
  onCancelar,
}) {
  const datosVacios = {
    nombre: "",
    url: "",
    descripcion: "",
    categorias: [],
  };
  const [datos, setDatos] = useState(
    sitioInicial
      ? {
          nombre: sitioInicial.nombre,
          url: sitioInicial.url,
          descripcion: sitioInicial.descripcion,
          categorias: sitioInicial.categorias,
        }
      : datosVacios,
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };
  const toggleCategoria = (categoria) => {
    const nuevoArray = datos.categorias.includes(categoria)
      ? datos.categorias.filter((c) => c !== categoria)
      : [...datos.categorias, categoria];

    setDatos({ ...datos, categorias: nuevoArray });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (datos.nombre.trim() === "") {
      setError("El nombre es obligatorio.");
      return;
    }

    const urlLimpia = normalizarUrl(datos.url.trim());
    if (urlLimpia === null) {
      setError("La URL no es válida.");
      return;
    }

    if (datos.categorias.length === 0) {
      setError("Elegí al menos una categoría.");
      return;
    }

    onGuardar({
      ...datos,
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      url: urlLimpia,
    });

    // Limpiar el formulario
    setDatos(datosVacios);
    setError("");
  };

  return (
    <div>
      <form className="formulario" onSubmit={handleSubmit}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre del sitio"
          value={datos.nombre}
          onChange={handleChange}
        />

        <input
          type="text"
          name="url"
          placeholder="URL (ej: wikipedia.org)"
          value={datos.url}
          onChange={handleChange}
        />

        <textarea
          name="descripcion"
          placeholder="Descripción corta"
          value={datos.descripcion}
          onChange={handleChange}
        />

        <fieldset>
          <legend>Categorías</legend>
          {categoriasDisponibles.map((categoria) => (
            <label key={categoria}>
              <input
                type="checkbox"
                checked={datos.categorias.includes(categoria)}
                onChange={() => toggleCategoria(categoria)}
              />
              {categoria}
            </label>
          ))}
        </fieldset>

        <button type="submit" className="btn-guardar">
          {sitioInicial ? "Guardar cambios" : "Agregar sitio"}
        </button>
        {sitioInicial && (
          <button type="button" className="btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}

        {error && <p className="error-form">{error}</p>}
      </form>
    </div>
  );
}

export default FormularioSitio;
