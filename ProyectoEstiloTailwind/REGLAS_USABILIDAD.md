# usabilidad_nombrealumno.md

Aplica etiquetas de diseño al proyecto de esta carpeta mediante la última versión de TailwindCSS.
Aplica las siguientes reglas de usabilidad y pautas de diseño:

## 1. Configuración de Tailwind

- R1. El proyecto usa Tailwind v4 con el plugin `@tailwindcss/vite` configurado en `vite.config.ts` junto a `react()`.
- R2. `src/index.css` contiene `@import "tailwindcss";` y ese fichero se importa en `main.tsx`.
- R3. Define el estilo base del `body` dentro de `@layer base` con `bg-slate-100 text-slate-900 antialiased`.
- R4. La configuración de Tailwind v4 vive en CSS: no hay `tailwind.config.js` ni `postcss.config.js`.

## 2. Paleta y color

- R5. Usa la paleta `slate` para fondos y texto neutro, y `blue` para la acción principal y los estados activos.
- R6. Cabeceras de tabla con `bg-slate-200` y texto `font-semibold text-slate-700`.
- R7. Filas de tabla alternadas en tono azul claro (`even:bg-blue-50`) para facilitar la lectura horizontal.
- R8. Para colores que dependen de los datos (por ejemplo, el género), usa un mapa que devuelva clases completas escritas en el código, como `bg-red-100 text-red-800`. Nunca construyas nombres de clase con plantillas (`` `bg-${color}` ``).
- R9. Mantén un único origen de color por tipo de dato: el mapa vive en un solo fichero.

## 3. Jerarquía tipográfica

- R10. Usa la sans-serif por defecto de Tailwind y evita la cursiva.
- R11. Usa solo cuatro tamaños de texto: `text-sm`, `text-base`, `text-lg` y `text-2xl` para el título de la vista.
- R12. Reserva `font-semibold` o `font-bold` para títulos, cabeceras y etiquetas de acción; el resto del texto usa peso normal.
- R13. Asegura contraste alto: texto oscuro sobre fondos claros (`text-slate-900` sobre `bg-white` o `bg-slate-100`).

## 4. Layout de página

- R14. Estructura cada vista con `<header>`, `<main>` y secciones etiquetadas.
- R15. El contenedor principal usa `min-h-screen bg-slate-100 text-slate-900`.
- R16. La cabecera usa `border-b border-slate-200 bg-white shadow-sm`.
- R17. El contenido va en `<main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">`.
- R18. La barra de acciones es una sección con `aria-label="Acciones"` y `className="flex flex-wrap items-center gap-3"`, para que el buscador y los botones salten de línea en pantallas estrechas.

## 5. Tarjetas, tablas y listados

- R19. Las tablas van dentro de una tarjeta con `rounded-lg bg-white shadow-sm` y `overflow-x-auto` para tener scroll horizontal en pantallas estrechas.
- R20. Las cabeceras de columna llevan `scope="col"`.
- R21. Las tarjetas de elementos usan `rounded-xl border border-slate-200 bg-white p-4 shadow-sm`.
- R22. El listado en tarjetas usa `grid gap-4 md:grid-cols-2 lg:grid-cols-3`. Por defecto ya es una columna en móvil.
- R23. Si no hay datos, muestra un mensaje con `text-slate-500` y una acción para crear el primero.

## 6. Botones y estados

- R24. Define las variantes de botón con `Record<Variante, string>`, donde cada valor es una cadena de clases. Variantes: `primario` (`bg-blue-600 text-white hover:bg-blue-700`), `secundario` (`bg-white text-slate-700 border border-slate-300 hover:bg-slate-50`) y `peligro` (`bg-red-600 text-white hover:bg-red-700`).
- R25. Todos los botones tienen `transition-colors` para el cambio de color al pasar el ratón.
- R26. Los botones usan `px-3 py-2 rounded-md` como tamaño por defecto.
- R27. Los botones deshabilitados usan `disabled:opacity-50 disabled:cursor-not-allowed` y el atributo `disabled`.
- R28. Un botón en estado de carga muestra un spinner (`animate-spin`) y añade `aria-busy="true"`.
- R29. El foco visible es obligatorio: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`.

## 7. Feedback y estados

- R30. Mientras se carga información, muestra un spinner con `role="status"` y `aria-live="polite"` y el texto "Cargando…".
- R31. Los errores se muestran con `role="alert"` y un texto breve en positivo, con la acción para resolverlo.
- R32. Cada acción del usuario (guardar, borrar, cambiar de vista) tiene respuesta visible: cambio de estado, mensaje o transición.

## 8. Formularios y modales

- R33. El modal usa un overlay fijo `fixed inset-0 bg-slate-900/50` y un panel `rounded-xl bg-white p-6 shadow-xl`.
- R34. El modal se declara con `role="dialog"` y `aria-modal="true"` y un `aria-labelledby` que apunte a su título.
- R35. Cada campo de formulario tiene un `<label>` asociado con `htmlFor` y un `id` único.
- R36. Los campos se organizan en una rejilla: `grid gap-4 sm:grid-cols-2`, de modo que en móvil ocupan una columna.
- R37. Los campos de texto usan `rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500`.
- R38. El formulario usa `noValidate` y muestra sus propios mensajes de error con `role="alert"`.
- R39. Las ayudas de un campo se asocian con `aria-describedby` al `id` del texto de ayuda.
- R40. Los botones de acción del formulario se alinean a la derecha: `flex justify-end gap-2`.
- R41. Crear y editar se hacen en el mismo modal. Siempre se puede salir con el botón Cancelar, el botón de cerrar o la tecla Escape.

## 9. Accesibilidad

- R42. Los elementos decorativos o iconos sin información llevan `aria-hidden="true"`.
- R43. Los botones que solo tienen icono llevan `aria-label` con la acción concreta ("Editar película").
- R44. El orden de tabulación coincide con el orden visual. No uses `tabIndex` positivo.
- R45. El contraste de texto sobre fondo debe ser suficiente en todas las vistas.

## 10. Responsive

- R46. Diseña primero para móvil y amplía con los prefijos `sm:`, `md:` y `lg:`.
- R47. Los puntos de corte que se usan son `sm` (640px), `md` (768px) y `lg` (1024px).
- R48. La vista en tabla debe tener scroll horizontal en pantallas estrechas en lugar de desbordar la página.

## 11. Consistencia

- R49. Las mismas clases de botón, tarjeta y campo se usan en todas las vistas: tabla, tarjetas y modal.
- R50. Un mismo dato se muestra con la misma etiqueta y el mismo formato en todas las vistas.
- R51. Los valores booleanos se muestran como "Sí" o "No", nunca como `true` o `false`.