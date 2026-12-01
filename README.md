# 📼 Páginas al Cuadrado

Directorio de sitios web organizado por categorías, con buscador, favoritos y un **modo admin de prueba** que simula una base de datos usando `localStorage`. Hecho con React y un diseño ochentoso inspirado en los videoclubes.

🔗 **Demo en vivo:** [[paginas-al-cuadrado.vercel.app/](https://paginas-al-cuadrado.vercel.app/)](https://paginas-al-cuadrado.vercel.app/))

![Vista principal de Páginas al Cuadrado](docs/captura-principal.png)

---

## ✨ Qué hace

- **Directorio de 35 sitios** repartidos en 7 categorías: Entretenimiento, Programación, Redes Sociales, Streaming, Arte, Herramientas y Guías y aprendizaje.
- **Buscador en tiempo real** por nombre.
- **Filtro por categoría**, combinable con el buscador. Un sitio puede pertenecer a varias categorías.
- **Favoritos** que se guardan en el navegador y siguen ahí al recargar, con su propia vista.
- **Ícono automático** de cada sitio a partir de su dominio, sin cargar imágenes a mano.
- **Etiquetas de color** por categoría en cada tarjeta.
- **Navbar flotante** que aparece al bajar más allá del buscador y las categorías, con mini buscador, selector de categorías y botón para volver arriba.
- **Diseño responsive**: la grilla se adapta sola de escritorio a celular.
- **Modo admin demo** con CRUD completo (ver abajo).

## 🔧 Modo admin (demo)

El botón **"Activar modo admin"** habilita una simulación de panel de administración para que cualquiera pueda probar cómo se interactúa con una base de datos, sin backend:

| Acción | Detalle |
|---|---|
| **Agregar** | Formulario con nombre, URL, descripción y categorías (checkboxes). |
| **Editar** | Reutiliza el mismo formulario, cargado con los datos del sitio elegido. |
| **Eliminar** | Pide confirmación y también lo quita de favoritos. |
| **Restablecer** | Vuelve a los 35 sitios originales y limpia los favoritos. |

Todo se guarda en `localStorage`, así que **los cambios son privados de cada navegador** y cada visitante arranca con los datos originales.

> ⚠️ Es una demo: no hay login ni seguridad real. Un panel de administración de verdad necesitaría un backend con autenticación.

## 🧠 Qué demuestra este proyecto

| Concepto | Dónde se ve |
|---|---|
| Componentes y props | `TarjetaSitio`, `FormularioSitio`, `Navbar`, `Footer` |
| `useState` y estado derivado | Búsqueda, categoría activa, lista filtrada |
| `useEffect` y limpieza | Persistencia en `localStorage`, observador de scroll |
| **Custom hook** | `useLocalStorage`, reutilizado para sitios y favoritos |
| Formularios controlados | Inputs, `textarea` y checkboxes con un único estado en forma de objeto |
| Validación | Normalización y chequeo de URLs antes de guardar |
| Inmutabilidad | Actualizaciones con `.map()`, `.filter()` y *spread*, sin mutar arrays |
| `useRef` + `IntersectionObserver` | Navbar que aparece según el scroll, sin escuchar cada píxel |
| Renderizado condicional | Modo admin, botones de edición, avisos y errores |
| CSS moderno | Variables, `grid` con `auto-fill`, `clamp()`, transiciones, selectores de atributo |
| Despliegue y SEO básico | Vercel, favicon propio, metadatos y Open Graph para compartir el link |

## 🛠️ Tecnologías

- **React** (hooks) con **Vite**
- **JavaScript** (ES6+)
- **CSS3** puro: variables, grid, flexbox y animaciones
- **localStorage** como persistencia
- **Google Favicon Service** para los íconos de los sitios
- **Vercel** para el despliegue

## 📁 Estructura

```
paginas-al-cuadrado/
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── FormularioSitio.jsx
│   │   ├── Navbar.jsx
│   │   └── TarjetaSitio.jsx
│   ├── data/
│   │   └── sitios.js          # datos iniciales (semilla)
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## 🚀 Cómo correrlo en tu compu

Necesitás tener [Node.js](https://nodejs.org/) instalado.

```bash
# 1. Clonar el repositorio
git clone https://github.com/LucasBarrios064/paginas-al-cuadrado.git

# 2. Entrar a la carpeta
cd paginas-al-cuadrado

# 3. Instalar dependencias
npm install

# 4. Levantar el servidor de desarrollo
npm run dev
```

Para generar la versión de producción: `npm run build`.

## 💡 Decisiones técnicas

- **`useLocalStorage` como custom hook.** La lógica de leer y guardar en `localStorage` aparecía dos veces (sitios y favoritos). Se extrajo a un hook que se usa igual que `useState`.
- **Las categorías de cada sitio son un array.** Permite que un sitio esté en varias a la vez y que el filtro use `.includes()`.
- **Validación de URL propia.** Un `new URL()` solo no alcanza: acepta palabras sueltas como `hola`. Se exige además un dominio con al menos un punto y una terminación válida. Así una URL inválida nunca llega a guardarse ni rompe el cálculo del ícono.
- **Un solo formulario para agregar y editar.** Si recibe un sitio, arranca cargado con sus datos; si no, arranca vacío. El `key` del componente fuerza el reinicio al cambiar de sitio.
- **`IntersectionObserver` en vez del evento `scroll`.** Avisa solo cuando el bloque de controles sale de la pantalla, sin ejecutarse en cada desplazamiento.
- **Persistencia sin backend, a propósito.** El proyecto está pensado como demostración del flujo CRUD, no como un sistema con datos compartidos.

## 👤 Autor

**Lucas Barrios**: Técnico Superior en Desarrollo de Software

[GitHub](https://github.com/LucasBarrios064) · [LinkedIn](https://www.linkedin.com/in/lucas-barrios-bbab13240/) · [Portfolio](https://portfolio-lucas-barrios.vercel.app) · lucasbarrios081@gmail.com
