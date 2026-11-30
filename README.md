# Misión 5. Vértice CLI

## ¿Qué es?

Landing page de un producto ficticio: **Vértice CLI**, una herramienta de línea de comandos para monitorizar contenedores desde la terminal. La página explica qué hace, enseña un ejemplo de su salida y cómo instalarla. No tiene datos reales.

## Tecnologías

- **React** con **Vite**: la interfaz se divide en componentes y Vite da un servidor de desarrollo rápido.
- **Tailwind CSS v4** con el plugin `@tailwindcss/vite`: todo el estilo se escribe con clases de utilidad y se configura en el propio CSS (`@import "tailwindcss"` y `@theme`), sin `tailwind.config.js`.
- **JetBrains Mono** (Google Fonts): la fuente de toda la página.

## Autopsia:
```
main.jsx ── importa index.css (Tailwind + @theme)
   └── App.jsx (estado del tema)
         ├── Cabecera
         ├── main
         │     ├── Hero ── Terminal
         │     └── Contenido (características + instalación)
         └── Footer
```

1. **`main.jsx`** monta `App` e importa `index.css`, donde están `@import "tailwindcss"`, los tokens de `@theme` y la animación. Así los estilos están disponibles en toda la aplicación.
2. **`App.jsx`** guarda en un estado (`oscuro`) si el tema es oscuro. Un `useEffect` añade o quita la clase `dark` en `<html>`. Se hace así porque `dark:` está configurado con `@custom-variant` para activarse por clase, lo que permite un botón de cambio de tema y no solo seguir al sistema operativo.
3. **`Cabecera`** recibe `oscuro` y `onCambiarTema` por props: el estado vive en `App` y la cabecera solo muestra el botón. Es un `flex` con el logo a la izquierda y la navegación y el botón a la derecha. En móvil se oculta la navegación (`hidden md:block`).
4. **`Hero`** es un `grid` de una columna en móvil y dos desde `lg:`: texto y botones a un lado y `Terminal` al otro.
5. **`Terminal`** recorre un array de líneas con `.map()`. Cada línea usa `animate-slide-in` con un retardo mayor que la anterior (`i * 150ms`), así que aparecen una detrás de otra.
6. **`Contenido`** tiene dos secciones. Las características salen de un array con `.map()` y se colocan en un `grid` de 1 columna en móvil y 3 desde `md:`. La instalación es un `grid` de 1 columna en móvil y 2 desde `lg:`.
7. **`Footer`** cierra la página con el aviso de que es un producto ficticio.


## Decisiones tomadas
- **Configuración CSS-first**: todo en `index.css`, sin `tailwind.config.js`.
- **Tokens propios en `@theme`**: `canvas`, `panel`, `ink`, `muted`, `line`, `accent` y `terminal`, más la fuente. Cada color claro tiene su pareja `-dark`.
- **Mobile-first**: las clases sin prefijo son para móvil y se amplía con `sm:`, `md:` y `lg:`. El diseño está pensado para 360px, 768px y 1280px.
- **Grid y Flexbox**: `grid` para columnas y `flex` para alinear en una dimensión.
- **Bonus**: la animación `slide-in` está definida con `@keyframes` dentro de `@theme` como `--animate-slide-in`, así que Tailwind la expone como la utilidad `animate-slide-in`. Se usa con `motion-safe:` para respetar a quien tiene activada la opción de reducir movimiento.
- **Accesibilidad básica**: HTML semántico, `aria-label` en el botón de tema y en la terminal, y anillos de foco con `focus-visible`.

## Declaración de uso de IA
He usado Claude para darme ideas de proyectos que cubriesen toda la rúbrica, y me dio la idea y un pequeño esquema de la 
estructura (el de Autopsia).

También le pedí una paleta de colores y sus versiones oscuras para que el modo oscuro fuera lo más coherente posible, aunque
la terminal no cambia de color porque no pega con la estética.

Por otro lado, todo el texto es una mezcla mía y de la IA para invertarme los datos, funcionalidades y demás.