# Auditoría DCU · Nestalgia, panel de administración

## 1. Temática y adaptación

### Temática elegida
He adaptado el dashboard como **panel de administración de Nestalgia**, la plataforma de lectura de mi TFG. Un dashboard de escritorio (Electron) encaja como la herramienta interna de la empresa, con la que se consultan los libros, los autores y los usuarios de la plataforma. Así el proyecto es único y, además, el panel de administración ya lo tenía como mejora futura del TFG.

### Cambios visuales
- **Nombre y logo:** Nestalgia, con el gatito de la marca.
- **Eslogan:** "Panel de administración · Libros, autores y usuarios".
- **Colores:** la paleta de Nestalgia (azul #4F72BD, azul oscuro #2F4E8C y lila #6B5BB5), con su versión de modo oscuro.
- **Textos:** adaptados a la temática de lectura.
- **Botón del tema:** un círculo flotante abajo a la derecha, solo con el icono de la luna o el sol.

### Adaptación de las 3 pestañas y sus APIs

| Pestaña  | Antes       | API GET                                   | Qué muestra |
|----------|-------------|-------------------------------------------|-------------|
| Libros   | Inventario  | Google Books (`/books/v1/volumes`), con clave | Portada, título, autor, año, género y sinopsis |
| Autores  | Incidencias | Open Library (`/search/authors.json`)     | Iniciales, nombre, fecha de nacimiento, nº de libros y obra más conocida |
| Usuarios | Personal    | Random User (`randomuser.me/api`)         | Foto, nombre, nombre de usuario, correo, país y fecha de registro |

No he reciclado ninguna API de la versión anterior: las tres son nuevas.

Se mantienen todos los requisitos de la UT1: Header, Sidebar con 3 pestañas, peticiones GET, componentes con props, `useState`, `useEffect` (en el reloj del Header), `.map()` y renderizado condicional.

La clave de Google Books no está en el repositorio: está en un archivo `.env` incluido en el `.gitignore`, y se entrega aparte.

## 2. Cómo he trabajado

1. **Validé la propuesta con el profesor** antes de empezar a programar.
2. **Validé la idea con mi compañero Alejandro** con 4 preguntas, antes de escribir código.
3. **Adapté el panel pantalla a pantalla**, aplicando sus respuestas.
4. **Probé cada pantalla con Alejandro**: le daba tareas concretas, le pedía que pensara en voz alta y no le ayudaba; solo observaba y apuntaba dónde dudaba.
5. **Clasifiqué los problemas** como golfos de ejecución o de evaluación.
6. **Hice los cambios y volví a probar** con él después de cada uno.

## 3. Análisis de usuarios (perfiles)

He creado dos perfiles a partir de lo que observé en las pruebas, y un tercero que soy yo, como administradora real de Nestalgia.

### Perfil 1 · Aiden, 23 años · Responsable del catálogo
- **Tareas:** buscar libros por título o ISBN, revisar sus datos y consultar autores.
- **Entorno:** ordenador de la oficina, a diario, varias veces al día.
- **Necesita:** encontrar los datos rápido y ver lo importante de un vistazo.
- **Le frustra:** que la app vaya lenta y pulsar "buscar" sin saber si está cargando, si ha fallado o si no hay resultados.

### Perfil 2 · Nathan, 19 años · Soporte a lectores
- **Tareas:** buscar la cuenta de un usuario concreto por su @ para ver su correo, su país o desde cuándo está registrado.
- **Entorno:** ordenador con varias ventanas abiertas y, a menudo, con prisa porque tiene a alguien esperando.
- **Necesita:** encontrar a la persona escribiendo su nombre de usuario tal cual lo ve (con la @).
- **Le frustra:** buscar a alguien y que no salga nada, sin saber si es que esa cuenta no existe.

### Perfil 3 · Rocío, 24 años · Fundadora y administradora de Nestalgia
- **Quién es:** creadora de Nestalgia, apasionada de la lectura y con formación en Diseño Gráfico. Compagina la plataforma con su trabajo y sus estudios.
- **Tareas:** revisar el catálogo de libros y autores y consultar las cuentas de los usuarios.
- **Entorno:** su portátil, en ratos sueltos.
- **Necesita:** que todo vaya rápido y esté claro y ordenado, porque tiene poco tiempo.
- **Le frustra:** perder el tiempo (esperar sin saber qué pasa o repetir búsquedas) y las interfaces desordenadas o incoherentes.

Lo normal es que los perfiles sean inventados, porque si te usas a ti misma corres el riesgo de diseñar solo para ti. Por eso mi perfil va acompañado de los otros dos y de las pruebas con Alejandro.

## 4. Herramientas de análisis usadas

- **Preguntas de validación**, antes de programar.
- **Perfiles de usuario**, para saber para quién diseño.
- **Prueba con usuario en pareja**, con tareas concretas y observando sin ayudar.
- **Pensar en voz alta**: Alejandro decía lo que pensaba mientras usaba el panel.
- **Preguntas al terminar cada prueba**: "¿Has sabido en todo momento qué tenías que hacer?" (ejecución) y "Cuando pulsabas algo, ¿sabías si había funcionado?" (evaluación).
- **Golfos de Norman**, para clasificar los problemas.

## 5. Validación inicial con el usuario

| Pregunta | Respuesta de Alejandro | Qué decidí |
|----------|------------------------|------------|
| Te digo tres pestañas: Usuarias, Autores y Libros. ¿Qué esperas encontrar en cada una? | "Usuarias" no la entendió: pensó que ahí estaba su propia cuenta. Además, para él los usuarios son lo secundario. | Cambiar el nombre y poner esa pestaña la última. |
| Si buscas un libro, ¿qué datos te gustaría ver de un vistazo? | Título, año, género, autor y sinopsis. De un autor: nombre, fecha de nacimiento, libros escritos y biografía. | Usar Google Books, que da la sinopsis. La biografía, como mejora futura. |
| ¿Dónde esperarías encontrar el buscador y cómo lo usarías? | En Libros (por título o ISBN) y en Autores (por nombre). | Un buscador en cada una. |
| ¿Qué es lo que más te molesta de una aplicación? | Que vaya lenta y que, al pulsar un botón, no se vea qué está pasando. | Pocos resultados por búsqueda, mensaje de "Cargando…" y avisos claros. |

Para Usuarios pidió: nombre de usuario, nombre, correo, foto de perfil, país y fecha de registro. Por eso elegí Random User, que tiene todos esos datos.

## 6. Decisiones tomadas con el usuario

### Orden de las pestañas
**Libros · Autores · Usuarios.** Usuarios va al final porque Alejandro lo consideraba lo secundario.

### Nombre de la pestaña de usuarios
- **"Usuarias":** Alejandro pensó que ahí estaba su propia cuenta.
- **"Cuentas de usuario":** se entendía, pero era demasiado largo para un botón de la sidebar.
- **"Usuarios":** más corto, pero al entrar no le quedaba del todo claro qué contenía.
- **Decisión final:** "Usuarios" + un subtítulo dentro de la vista ("Todas las cuentas registradas en Nestalgia").

### Una descripción en cada sección
Alejandro propuso poner un subtítulo así en todas las secciones. Ahora Libros y Autores también lo tienen, y cada uno dice qué se puede hacer en esa pantalla.

### El eslogan del header
El texto de debajo de "Nestalgia" era el eslogan de la app ("Tu nido lector…"), y a Alejandro le resultaba raro porque no describía el dashboard. Lo cambié por "Panel de administración · Libros, autores y usuarios".

### Datos que quedaron fuera
- **Sinopsis:** Open Library no la da en la búsqueda (haría falta una segunda petición por libro). Por eso usé Google Books, que la incluye en la misma petición.
- **Biografía de los autores:** haría falta una segunda petición por cada autor, lo que haría la app más lenta, y eso era justo lo que más le molestaba a Alejandro. La dejo como mejora futura.

### Usuarios
- **Nacionalidades:** algunos nombres venían en otros alfabetos (persa, cirílico) y no se podían escribir en el buscador. Limité las nacionalidades a países con alfabeto latino.
- **Semilla (`seed`):** cada vez que se pulsaba el botón salían usuarios distintos, lo que no tiene sentido en un panel real. Con la semilla salen siempre los mismos.
- La API genera los usuarios y no tiene un buscador propio, así que cargo 48 y el buscador filtra entre ellos.

### Consistencia y orden
- **Barra de búsqueda:** el título, el subtítulo, el buscador y el botón estaban demasiado juntos. Ahora el buscador y el botón van en la misma línea, con el botón a la derecha, y hay más espacio.
- **Textos iguales en todas las pantallas:** placeholders con el estilo "Escribe…" y botones "Buscar libros", "Buscar autores" y "Buscar usuarios" (antes ponía "Ver los usuarios").
- **Tarjetas distintas según su contenido:** mantengo iguales los botones, el buscador y los colores (consistencia), pero cada tarjeta encaja con lo que muestra: tarjeta de perfil con foto redonda en Usuarios, portada protagonista en Libros y ficha horizontal con las iniciales en Autores (la API no da fotos de autores).
- **Botón del modo oscuro:** abajo a la derecha y solo con el icono, que es como suele estar en otras aplicaciones. Al pasar el ratón aparece un texto que explica qué hace.

## 7. Golfos detectados

### Golfo de ejecución (¿cómo lo hago?)
- **Buscar con la @ en Usuarios:** en la tarjeta se ve `@usuario`, así que lo natural es escribirlo con la @, pero los usuarios están guardados sin ella y no se encontraba nada. Ahora se quita la @ de lo escrito antes de comparar, y funciona con y sin ella.

### Golfo de evaluación (¿qué ha pasado?)
- **Usuarios:** al buscar un usuario que no existe (por ejemplo "rocio123"), la lista se quedaba vacía sin ningún mensaje. → Iteración 1.
- **Libros:** al buscar con el buscador vacío o sin poner un título, no aparecía ningún mensaje de qué estaba pasando. → Iteración 2.
- **Errores de la API:** al probar Google Books sin clave apareció un error 429 (cuota agotada), y en la pantalla no se mostraba nada, solo en la consola. → Se resuelve en la iteración 2.

## 8. Iteraciones del ciclo DCU

### Iteración 1 · Usuarios: aviso cuando no existe el usuario
- **Problema (golfo de evaluación):** al buscar un usuario que no existe, la lista se quedaba vacía sin ningún mensaje. Alejandro no sabía si el usuario no existía o si algo había fallado. Fue lo único que no vio claro de esa pantalla.
- **Qué cambié:** un mensaje con renderizado condicional que aparece cuando ya hay usuarios cargados, se ha escrito algo y no coincide ninguno: "No existe ningún usuario con el nombre …". Va en el color de error de la paleta.
- **Por qué:** lo señaló Alejandro en la prueba, y es justo la frustración del perfil de Nathan.
- **Qué mejoró:** al volver a probarlo, Alejandro dijo que "ahora muchísimo mejor", y que el color rojo le dejaba claro que era un error.

### Iteración 2 · Libros: avisos de lo que está pasando
- **Problema (golfo de evaluación):** si buscaba sin poner un título o con el buscador vacío, no salía ningún mensaje. Por dentro, la API devolvía un error o no encontraba resultados, y solo se veía en la consola.
- **Qué cambié:** un estado `aviso` con un mensaje para cada caso:
  - Buscador vacío: "Escribe un título o ISBN para buscar" (y no se llama a la API).
  - Sin resultados: "No hay ningún libro que coincida con …".
  - Error de la API: "No se han podido cargar los libros."
- **Por qué:** lo señaló Alejandro en la prueba, y es la frustración de Aiden y la mía de no saber qué está pasando. De paso, también cubre el caso del error 429.
- **Qué mejoró:** al volver a probarlo, Alejandro lo vio muy bien y ya apenas encontraba fallos.
- **Lo que apliqué después:** en la pantalla de **Autores** incluí estos avisos desde el principio, aplicando lo aprendido en esta iteración.

## 9. Principios del DCU aplicados (ISO 9241-210)

1. **Comprensión explícita de usuarios, tareas y entornos:** tres perfiles (Aiden, Nathan y yo) con sus tareas, su entorno y sus frustraciones.
2. **Implicar a los usuarios durante todo el proceso:** Alejandro validó la idea antes de programar, probó cada pantalla, y sus comentarios decidieron nombres, datos, orden y mensajes.
3. **Evaluación centrada en el usuario:** después de cada cambio volví a probar con él para comprobar si el problema se había resuelto.
4. **Proceso iterativo:** dos iteraciones completas, y el nombre de la pestaña de usuarios pasó por cuatro versiones.
5. **Toda la experiencia de usuario:** entrar (subtítulos), buscar (barra de búsqueda y placeholders), esperar ("Cargando…"), equivocarse (avisos) y no encontrar nada ("No existe…"), en modo claro y oscuro.
6. **Equipo multidisciplinar:** mi formación en Diseño Gráfico (paleta, jerarquía visual, consistencia) + el desarrollo en React + la visión de Alejandro como usuario.

## 10. Conclusiones

Lo que más me ha sorprendido es que muchos problemas que yo no veía, Alejandro los encontró en cuanto empezó a usar el panel, como el nombre de la pestaña de usuarios o que no saliera ningún mensaje al no encontrar resultados. Observarle sin ayudarle me ha enseñado a diseñar pensando en quien usa la app, y no solo en que el código funcione.

Con más tiempo, mejoraría:
- La biografía de los autores, con una segunda petición.
- Las fotos de los autores, con las iniciales como plan B.
- Una ficha de detalle para cada libro.