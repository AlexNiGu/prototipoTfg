# CSS Visualizer

Aplicación web para depurar la maquetación de páginas web. Representa el DOM de una página en un visor 3D, donde cada elemento es una capa situada según su nivel de anidamiento, y permite inspeccionar y modificar sus estilos CSS en tiempo real.

Trabajo Final de Grado de Ingeniería Informática (UOC) · Alex Nieto Guarasa · 2027

**Demo:** https://alexnigu.github.io/prototipoTfg/

## Funcionalidades

- Carga de una página de prueba y extracción de su DOM.
- Visor 3D del DOM: rotar, desplazar y ampliar la escena con el ratón.
- Árbol de elementos sincronizado con el visor 3D.
- Selección de elementos desde el árbol o desde el visor.
- Inspector con las propiedades del box model del elemento seleccionado.
- Edición de estilos en tiempo real, con validación de propiedades y valores.
- Restablecimiento de una propiedad o de todos los cambios.
- Slider *Explode* para separar las capas y botón *Reset view* para volver a la vista inicial.

## Tecnologías

| Ámbito | Tecnología | Versión |
|---|---|---|
| UI | React | 19.3 |
| Lenguaje | TypeScript | 6.0 |
| Build y servidor de desarrollo | Vite | 8.3 |
| 3D | Three.js | 0.187 |
| 3D en React | React Three Fiber | 9.8 |
| Utilidades 3D | Drei | 10.7 |
| Estado global | Zustand | 5.1 |
| Estilos | CSS Modules + clsx | — |

## Requisitos

- **Node.js** 20.19 o superior, o 22.12 o superior (lo exige Vite 8). Se recomienda Node 24, que es la versión que usa el despliegue.
- **npm** (se instala junto con Node).
- **Git**, para clonar el repositorio.
- Un **navegador** actualizado con WebGL 2 y la aceleración por hardware activada: Chrome, Edge, Firefox o Safari.
- Unos 300 MB de espacio libre para las dependencias.

Para comprobar las versiones instaladas:

```bash
node -v
npm -v
```

## Instalación y ejecución en local

```bash
# 1. Clonar el repositorio
git clone https://github.com/AlexNiGu/prototipoTfg.git
cd prototipoTfg

# 2. Instalar las dependencias
npm install

# 3. Arrancar el servidor de desarrollo
npm run dev
```

Vite muestra en la terminal la dirección local, por defecto http://localhost:5173/prototipoTfg/. Abre esa dirección en el navegador.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca el servidor de desarrollo con recarga en caliente (HMR). |
| `npm run build` | Comprueba los tipos con `tsc` y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve en local la versión generada en `dist/` para probarla antes de publicarla. |
| `npm run lint` | Analiza el código con ESLint. |

## Uso

1. Al abrir la aplicación, se carga automáticamente la página de prueba (`public/test-pages/landing.html`) y aparece en el visor 3D.
2. Arrastra con el botón izquierdo para rotar, usa la rueda para acercar y el botón derecho para desplazar.
3. Haz clic en una capa del visor o en una fila del árbol de la izquierda para seleccionar un elemento.
4. En el inspector de la derecha, cambia el valor de una propiedad y pulsa Enter. El visor se actualiza al momento.
5. Pulsa `×` para deshacer una propiedad, o **Restablecer todo** para volver al estado original.

Los cambios de estilo son temporales: se aplican a la página cargada en memoria y no modifican ningún archivo.

### Añadir otras páginas de prueba

Por seguridad, el navegador solo permite leer el DOM de páginas del mismo origen que la aplicación (política del mismo origen). Por eso las páginas que se analizan deben estar en `public/test-pages/`. Para probar otra, añade el archivo HTML en esa carpeta y cambia `TEST_PAGE_URL` en `src/layout/WebPreview/WebPreview.tsx`.

## Estructura del proyecto

```
src/
├── 3DVisor/        Visor 3D: Dom3DViewer, DomNode3D, barra de herramientas y etiqueta
├── components/     Componentes de UI reutilizables (Button, TextInput, Slider, Chip…)
├── layout/         Paneles de la aplicación: Header, ElementTree, WebPreview, Inspector
├── services/       Lógica sin React: DomService, SceneMapperService, StyleService
├── store/          Estado global con Zustand (useInspectorStore)
├── utilities/      Funciones auxiliares (findNode)
├── styles/         Variables y estilos globales
├── App.tsx
└── main.tsx        Punto de entrada (createRoot)
public/
└── test-pages/     Páginas HTML de prueba
```

## Despliegue

Cada `push` a la rama `main` lanza el workflow `.github/workflows/deploy.yml`, que:

1. instala las dependencias con `npm ci` sobre Node 24;
2. genera la versión de producción con `npm run build`;
3. publica la carpeta `dist/` en la rama `gh-pages`.

GitHub Pages sirve la aplicación desde la rama `gh-pages` (*Settings → Pages → Deploy from a branch → gh-pages / root*). El workflow también se puede lanzar a mano desde la pestaña *Actions*.

## Licencia

MIT. Consulta el archivo [LICENSE](LICENSE).