function NavBar({
  visible,
  busqueda,
  onBusqueda,
  categorias,
  categoriaActiva,
  onCategoria,
}) {
  return (
    <nav className={`navbar ${visible ? "visible" : ""}`}>
      <span className="navbar-logo">Páginas al Cuadrado</span>

      <input
        type="text"
        className="navbar-buscador"
        placeholder="Buscar..."
        value={busqueda}
        onChange={(e) => onBusqueda(e.target.value)}
      />

      <select
        className="navbar-select"
        value={categoriaActiva}
        onChange={(e) => onCategoria(e.target.value)}
      >
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c === "Favoritos" ? "♥ Favoritos" : c}
          </option>
        ))}
      </select>

      <button
        className="navbar-subir"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ Subir
      </button>
    </nav>
  );
}

export default NavBar;
