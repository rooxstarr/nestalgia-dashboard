# Auditoría DCU · Nestalgia, panel de administración

## 1. Temática y adaptación

### 1.1. Temática elegida
El dashboard se ha reorientado como **panel de administración de Nestalgia**, la plataforma de lectura que se está desarrollando como Trabajo de Fin de Grado. Se eligió esta temática por dos motivos. En primer lugar, permite que el proyecto sea único y esté relacionado con el resto del trabajo del curso. En segundo lugar, un dashboard de escritorio encaja mejor como herramienta interna de la empresa que como aplicación para los lectores: es el panel desde el que el equipo de Nestalgia consulta el catálogo de libros, los autores y las cuentas registradas en la plataforma. Además, el panel de administración ya estaba planteado como una de las mejoras futuras del TFG.

La temática se comunicó al profesor antes de comenzar los cambios y se dio el visto bueno.

### 1.2. Cambios visuales
- **Nombre y logotipo:** se utilizan el nombre y el logotipo de Nestalgia.
- **Descripción del encabezado:** bajo el nombre aparece "Panel de administración · Libros, autores y usuarios".
- **Paleta de color:** todos los colores se han sustituido por la paleta de Nestalgia: azul (#4F72BD) para las acciones principales, azul oscuro (#2F4E8C) para los estados de hover y los títulos, y lila (#6B5BB5) como color de acento. Cada color tiene su equivalente en el modo oscuro, que utiliza tonos de azul noche en lugar de negro.
- **Textos:** se han adaptado todos los textos de la interfaz a la temática de lectura.
- **Selector de tema:** el botón para cambiar entre modo claro y oscuro pasa a ser un círculo flotante en la esquina inferior derecha, con el icono de luna o sol.

### 1.3. Adaptación de las pestañas y sus APIs

| Pestaña  | Versión anterior | API (GET)                                      | Información que muestra |
|----------|------------------|------------------------------------------------|-------------------------|
| Libros   | Inventario       | Google Books (`/books/v1/volumes`), con clave  | Portada, título, autor, año de publicación, género y sinopsis |
| Autores  | Incidencias      | Open Library (`/search/authors.json`)          | Iniciales, nombre, fecha de nacimiento, número de obras y obra más conocida |
| Usuarios | Personal         | Random User (`randomuser.me/api`)              | Foto de perfil, nombre, nombre de usuario, correo, país y fecha de registro |

No se ha reutilizado ninguna de las APIs de la versión anterior (JSONPlaceholder y Fake Store API). Los archivos de cada vista y de cada tarjeta se han renombrado y adaptado, de modo que no quedan componentes sin uso en el proyecto.

Se mantienen todos los requisitos de la UT1:
- **Header** con logotipo, nombre, descripción y reloj.
- **Sidebar** con tres pestañas.
- **Consumo de APIs** mediante peticiones GET con `fetch`.
- **Componentes y props:** cada vista pinta sus tarjetas pasándoles los datos por props.
- **`useState`** para la sección activa, las listas, el texto del buscador, el estado de carga y los avisos.
- **`useEffect`** para el reloj del Header.
- **`.map()`** para traducir los datos de cada API a interfaces propias y para pintar las tarjetas.
- **Renderizado condicional** en el Canvas, los mensajes de carga, los avisos y las portadas.

La clave de la API de Google Books no se incluye en el repositorio: se guarda en un archivo `.env`, excluido mediante el `.gitignore`, y se entrega por separado.

## 2. Metodología de trabajo

El proceso se ha organizado de la siguiente manera:

1. **Comunicación de la temática al profesor** antes de comenzar.
2. **Validación de la idea con el usuario de pruebas** (Alejandro, compañero de clase), mediante cuatro preguntas realizadas antes de programar.
3. **Adaptación de la interfaz pantalla a pantalla**, teniendo en cuenta sus respuestas.
4. **Pruebas con usuario** al terminar cada pantalla. Se le planteaba una tarea concreta (por ejemplo, buscar un usuario o un libro), se le pedía que expresara en voz alta lo que pensaba y no se le ayudaba en ningún momento: solo se observaba y se anotaba dónde dudaba o qué no entendía.
5. **Clasificación de los problemas** como golfos de ejecución o de evaluación.
6. **Implementación de las mejoras y nueva prueba** con el mismo usuario, para comprobar si el problema quedaba resuelto.

## 3. Análisis de usuarios (perfiles)

Se han definido tres perfiles de usuario. Los dos primeros se han construido a partir de lo observado durante las pruebas; el tercero corresponde a la administradora real de la plataforma, ya que, si Nestalgia estuviera en funcionamiento, sería quien utilizaría este panel.

### Perfil 1 · Aiden, 23 años · Responsable del catálogo
- **Tareas:** buscar libros por título o ISBN, revisar sus datos y consultar información sobre los autores.
- **Entorno:** ordenador de la oficina, con un uso diario y varias veces al día.
- **Necesidades:** encontrar la información rápidamente y ver los datos más importantes de un vistazo.
- **Frustraciones:** que la aplicación sea lenta y no saber, al realizar una búsqueda, si está cargando, si se ha producido un error o si simplemente no hay resultados.

### Perfil 2 · Nathan, 19 años · Soporte a lectores
- **Tareas:** localizar la cuenta de un usuario concreto a partir de su nombre de usuario, para consultar su correo, su país o su fecha de registro.
- **Entorno:** ordenador con varias ventanas abiertas, normalmente con prisa porque hay alguien esperando una respuesta.
- **Necesidades:** encontrar al usuario escribiendo su nombre de usuario tal y como aparece en pantalla, con la @.
- **Frustraciones:** realizar una búsqueda y que no aparezca nada, sin saber si la cuenta no existe o si ha fallado algo.

### Perfil 3 · Rocío, 24 años · Fundadora y administradora de Nestalgia
- **Descripción:** creadora de la plataforma, con formación previa en Diseño Gráfico, que compagina la gestión de Nestalgia con el trabajo y los estudios.
- **Tareas:** revisar el catálogo de libros y autores y consultar las cuentas de los usuarios.
- **Entorno:** ordenador portátil, en ratos de tiempo reducidos.
- **Necesidades:** una interfaz rápida, clara y ordenada, ya que dispone de poco tiempo.
- **Frustraciones:** las esperas sin información sobre lo que ocurre, tener que repetir búsquedas y las interfaces desordenadas o poco coherentes.

Utilizar un perfil basado en la propia autora tiene el riesgo de diseñar únicamente según su criterio personal. Por este motivo, se ha combinado con los otros dos perfiles y, sobre todo, con las pruebas realizadas con un usuario externo.

## 4. Herramientas de análisis utilizadas

- **Preguntas de validación**, antes de comenzar el desarrollo, para comprobar si la idea se entendía y qué esperaba encontrar el usuario.
- **Perfiles de usuario**, para tener presente a quién va dirigido el panel y qué necesita cada tipo de usuario.
- **Pruebas con usuario en pareja**, basadas en tareas concretas y en la observación sin intervenir.
- **Pensamiento en voz alta**: el usuario verbalizaba lo que pensaba mientras utilizaba la aplicación, lo que permitía detectar dudas que no se aprecian solo observando.
- **Preguntas tras cada prueba:**
  - "¿Has sabido en todo momento qué tenías que hacer?" → orientada a detectar golfos de ejecución.
  - "Cuando pulsabas algo, ¿sabías si había funcionado?" → orientada a detectar golfos de evaluación.
- **Golfos de ejecución y evaluación de Norman**, como marco para clasificar cada problema: el golfo de ejecución aparece cuando el usuario no sabe cómo realizar una acción, y el de evaluación, cuando no entiende qué ha ocurrido después de realizarla.

## 5. Validación inicial con el usuario

Antes de programar se realizaron cuatro preguntas al usuario de pruebas:

| Pregunta | Respuesta del usuario | Decisión tomada |
|----------|-----------------------|-----------------|
| Las pestañas serán Usuarios, Autores y Libros. ¿Qué esperas encontrar en cada una? | Entendió que en "Usuarios" estaba su propia cuenta, y no el listado de todas las cuentas. Además, consideraba esta sección la menos importante del panel. | Revisar el nombre de la pestaña y colocarla en último lugar. |
| Si buscas un libro, ¿qué datos te gustaría ver de un vistazo? | Título, año, género, autor y sinopsis. En el caso de los autores: nombre, fecha de nacimiento, libros escritos y biografía. | Utilizar Google Books, que proporciona la sinopsis. La biografía se deja como mejora futura. |
| ¿Dónde esperarías encontrar el buscador y cómo lo utilizarías? | En Libros, buscando por título o ISBN, y en Autores, buscando por nombre. | Incluir un buscador en cada una de estas secciones. |
| ¿Qué es lo que más te molesta de una aplicación? | Que vaya lenta y que, al pulsar un botón, no se vea qué está pasando. | Limitar el número de resultados por búsqueda, mostrar un mensaje de carga e incorporar avisos claros. |

Para la sección de usuarios, el usuario indicó que le gustaría ver el nombre de usuario, el nombre, el correo, la foto de perfil, el país y la fecha de registro. Por este motivo se eligió la API Random User, que proporciona todos esos datos.

## 6. Decisiones tomadas a partir de las pruebas

### 6.1. Orden de las pestañas
Las pestañas se ordenan como **Libros · Autores · Usuarios**. Usuarios se coloca en último lugar porque el usuario la consideraba la sección secundaria del panel.

### 6.2. Nombre de la pestaña de usuarios
El nombre de esta pestaña ha pasado por varias versiones:
1. **"Usuarios":** el usuario de pruebas entendió que ahí aparecería su propia cuenta.
2. **"Cuentas de usuario":** resultaba más claro, pero demasiado largo para un botón de la barra lateral.
3. **Decisión final:** se recupera "Usuarios", que es corto y encaja con el resto de pestañas, y se añade un subtítulo dentro de la vista, "Todas las cuentas registradas en Nestalgia", que aclara su contenido nada más entrar. Al volver a probarlo, el contenido de la sección quedó claro.

### 6.3. Subtítulo en todas las secciones
A partir de la solución anterior, el usuario propuso incluir una pequeña descripción en todas las secciones. Se ha añadido un subtítulo también en Libros ("Busca cualquier libro del catálogo por título o ISBN") y en Autores ("Consulta los autores, sus libros y su obra más conocida"). Estos subtítulos indican qué se puede hacer en cada pantalla, lo que también ayuda a reducir el golfo de ejecución.

### 6.4. Descripción del encabezado
Bajo el nombre de la aplicación aparecía el eslogan de Nestalgia ("Tu nido lector: construye el hábito, página a página"). Al usuario le resultaba confuso, ya que es el eslogan de la app de lectura y no describe para qué sirve el dashboard. Se ha sustituido por "Panel de administración · Libros, autores y usuarios", que explica qué es la herramienta y qué contiene.

### 6.5. Datos que no se han incluido
- **Sinopsis de los libros:** Open Library no la devuelve en su búsqueda, por lo que habría que hacer una petición adicional por cada libro. Por eso se eligió Google Books, que la incluye en la misma petición.
- **Biografía de los autores:** también requeriría una petición adicional por cada autor, lo que aumentaría el tiempo de carga. Como la lentitud era precisamente lo que más molestaba al usuario, se ha dejado como mejora futura.

### 6.6. Ajustes en la sección de usuarios
- **Nacionalidades:** la API generaba algunos nombres en alfabetos no latinos (persa o cirílico), que no se podían escribir en el buscador. Se han limitado las nacionalidades a países que utilizan el alfabeto latino.
- **Semilla (`seed`):** cada vez que se pulsaba el botón aparecían usuarios diferentes, algo que no tiene sentido en un panel de administración real. Con una semilla fija, la API devuelve siempre los mismos usuarios.
- **Filtrado:** esta API no dispone de buscador propio, ya que genera los usuarios. Por ello se cargan 48 usuarios y el filtrado por nombre de usuario se realiza dentro de la aplicación.

### 6.7. Organización y coherencia visual
- **Barra de búsqueda:** el título, el subtítulo, el campo de búsqueda y el botón aparecían demasiado juntos. Se han agrupado el campo y el botón en la misma línea, con el botón a la derecha, como en la mayoría de buscadores, y se ha aumentado la separación entre los elementos.
- **Unificación de textos:** todos los campos de búsqueda siguen el formato "Escribe…" y todos los botones el formato "Buscar…". Anteriormente, en Usuarios el botón decía "Ver los usuarios", lo que no seguía el mismo criterio.
- **Tarjetas adaptadas a su contenido:** al terminar las tres pantallas se comprobó que todas tenían exactamente el mismo aspecto. Se decidió mantener iguales los elementos con los que se interactúa (botones, buscador, colores y mensajes), para que el usuario aprenda a usar una pantalla y sepa usar las demás, pero adaptar cada tarjeta a la información que muestra:
  - **Usuarios:** tarjeta de perfil vertical, con la foto redonda.
  - **Libros:** tarjeta vertical en la que la portada es la protagonista.
  - **Autores:** ficha horizontal con un círculo con las iniciales del autor, ya que esta API no proporciona fotografías.
- **Selector de tema:** se ha colocado en la esquina inferior derecha y solo con el icono, que es donde suele encontrarse en otras aplicaciones. Como ya no tiene texto, al pasar el ratón por encima aparece una indicación de lo que hace ("Cambiar a modo oscuro" o "Cambiar a modo claro").

## 7. Auditoría de golfos

### 7.1. Golfo de ejecución
- **Búsqueda con la @ en Usuarios:** en las tarjetas, el nombre de usuario aparece precedido de @, por lo que lo natural es escribirlo así en el buscador. Sin embargo, los datos se guardan sin ese símbolo y la búsqueda no encontraba ningún resultado. Se ha solucionado eliminando la @ del texto introducido antes de compararlo, de forma que la búsqueda funciona tanto si se escribe como si no.

### 7.2. Golfos de evaluación
- **Usuarios:** al buscar un usuario que no existe, la lista quedaba vacía sin ningún mensaje. → Iteración 1.
- **Libros:** al buscar con el campo vacío o sin escribir un título, no aparecía ningún mensaje sobre lo que estaba ocurriendo. → Iteración 2.
- **Errores de la API:** durante las primeras pruebas, Google Books devolvió un error 429 (cuota agotada) porque todavía no se usaba una clave propia. El error solo se veía en la consola, por lo que un usuario no habría sabido que la búsqueda había fallado. → Se soluciona en la iteración 2.

## 8. Registro de iteraciones del ciclo DCU

### Iteración 1 · Usuarios: aviso cuando el usuario no existe
- **Problema (golfo de evaluación):** al buscar un usuario que no existe (por ejemplo, "rocio123"), la lista se quedaba vacía y no aparecía ningún mensaje. El usuario no podía saber si esa cuenta no existía o si se había producido algún error. Fue el único aspecto de esta pantalla que el usuario de pruebas no consideró claro.
- **Cambio realizado:** se ha añadido un mensaje mediante renderizado condicional que solo aparece cuando se cumplen tres condiciones: ya hay usuarios cargados, se ha escrito algo en el buscador y ningún usuario coincide con la búsqueda. El mensaje indica "No existe ningún usuario con el nombre …" y utiliza el color de error de la paleta.
- **Motivo:** fue el problema que señaló el usuario durante la prueba, y coincide con la principal frustración del perfil de Nathan.
- **Resultado:** al repetir la prueba, el usuario consideró que la pantalla había mejorado mucho y que el color del mensaje le permitía identificarlo como un error sin necesidad de leerlo.

### Iteración 2 · Libros: avisos sobre lo que está ocurriendo
- **Problema (golfo de evaluación):** al buscar con el campo vacío o sin escribir un título, no aparecía ningún mensaje. Internamente, la API devolvía un error o no encontraba resultados, pero esa información solo se mostraba en la consola.
- **Cambio realizado:** se ha añadido un estado `aviso` que muestra un mensaje diferente según la situación:
  - **Campo vacío:** "Escribe un título o ISBN para buscar". En este caso ni siquiera se realiza la petición a la API.
  - **Sin resultados:** "No hay ningún libro que coincida con …".
  - **Error de la API:** "No se han podido cargar los libros."
- **Motivo:** fue el problema que señaló el usuario al probar la pantalla, y coincide con las frustraciones de los perfiles de Aiden y Rocío, que necesitan saber qué está pasando en cada momento. Además, con este cambio también se informaría de errores como el 429.
- **Resultado:** al repetir la prueba, el usuario valoró muy positivamente el cambio y apenas encontró nuevos problemas.
- **Aplicación posterior:** en la sección de Autores, estos avisos se incluyeron desde el principio, aplicando lo aprendido en esta iteración.

## 9. Principios del DCU aplicados (ISO 9241-210)

1. **Comprensión explícita de usuarios, tareas y entornos:** se han definido tres perfiles con sus tareas, el entorno en el que utilizan el panel y lo que les frustra.
2. **Implicación de los usuarios durante todo el proceso:** el usuario de pruebas participó antes de programar (validando la idea), durante el desarrollo (probando cada pantalla) y después de cada cambio. Sus observaciones han decidido nombres, datos, orden y mensajes.
3. **Evaluación centrada en el usuario:** cada cambio se volvió a probar con el usuario para comprobar que el problema estaba resuelto.
4. **Proceso iterativo:** se han realizado dos iteraciones completas, y el nombre de la pestaña de usuarios se modificó varias veces hasta encontrar una solución adecuada.
5. **Experiencia de usuario completa:** se han tenido en cuenta todos los momentos de uso: al entrar en cada sección (subtítulos), al buscar (barra de búsqueda y textos de ayuda), al esperar (mensaje de carga), al cometer un error (avisos) y al no encontrar resultados, tanto en modo claro como en modo oscuro.
6. **Equipo multidisciplinar:** se han combinado los conocimientos previos de diseño gráfico (paleta de color, jerarquía visual y coherencia entre pantallas), el desarrollo en React y la perspectiva del usuario de pruebas.

## 10. Conclusiones

La aplicación de los golfos de Norman y del ciclo DCU ha permitido detectar problemas que no resultaban evidentes durante el desarrollo, como la ambigüedad del nombre de la pestaña de usuarios o la falta de mensajes cuando una búsqueda no obtenía resultados. Al conocer cómo funciona el código, es fácil dar por hecho que la interfaz se entiende; observar a otra persona utilizándola, sin ayudarla, ha demostrado ser la forma más eficaz de comprobar si realmente es así.

También se ha comprobado la importancia de aplicar lo aprendido en cada iteración: los avisos que surgieron en la sección de Libros se incorporaron directamente en Autores, evitando repetir el mismo problema.

Como mejoras futuras se plantean:
- Incorporar la biografía de los autores.
- Mostrar las fotografías de los autores, utilizando las iniciales cuando no estén disponibles.
- Añadir una vista de detalle para cada libro.