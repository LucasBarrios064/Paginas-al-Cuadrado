function TarjetaSitio({
  sitio,
  esFavorito,
  onToggleFavorito,
  esAdmin,
  onEliminarSitio,
  onEditar,
}) {
  // Obtener el dominio del sitio para generar la URL del favicon
  const dominio = new URL(sitio.url).hostname;
  const iconoUrl = `https://www.google.com/s2/favicons?domain=${dominio}&sz=64`;

  return (
    // Mostrar el favicon, nombre, descripción y categorías del sitio
    <div className="tarjeta">
      <a href={sitio.url} target="_blank" rel="noopener noreferrer">
        <img
          src={iconoUrl}
          alt={`${sitio.nombre} icon`}
          width="32"
          height="32"
        />
        {sitio.nombre}
      </a>
      <p className="descripcion">{sitio.descripcion}</p>
      <div className="etiquetas">
        {sitio.categorias.map((categoria) => (
          <span key={categoria} className="etiqueta" data-categoria={categoria}>
            {categoria}
          </span>
        ))}
      </div>
      <button
        onClick={() => onToggleFavorito(sitio.id)}
        className="btn-favorito"
        aria-label="Marcar como favorito"
      >
        {esFavorito ? "❤️" : "🤍"}
      </button>

      {esAdmin && (
        <div className="acciones-admin">
          <button className="btn-editar" onClick={() => onEditar(sitio)}>
            Editar ✏️
          </button>
          <button
            className="btn-eliminar"
            onClick={() => onEliminarSitio(sitio.id)}
          >
            Eliminar 🗑️
          </button>
        </div>
      )}
    </div>
  );
}

export default TarjetaSitio;
