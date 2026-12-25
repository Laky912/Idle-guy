# Idle Guy Life

Un simulador de vida idle jugable en navegador, creado con **HTML, CSS, JavaScript y Canvas 2D**. No es un panel web: la pantalla principal es un escenario ilustrado con personaje, HUD, lugares, acciones y ventanas de juego.

## Jugar

https://laky912.github.io/Idle-guy/

## Cómo se juega

- Empieza sin dinero ni trabajo, en la calle o en una habitación con tus padres.
- Usa el mapa para visitar la zona comercial, la universidad, el gimnasio, la tienda, el centro médico, el parque y el centro de ocio.
- Busca chatarra, encuentra un empleo, trabaja turnos y cobra un salario diario.
- Come, descansa y cuida tu salud.
- Estudia, mejora tus habilidades, consigue mejores trabajos y alquila una habitación.
- Haz amistades, queda con gente y empieza una relación.
- El tiempo, los días, los meses, la edad, los eventos y los ingresos avanzan en segundo plano.

La partida se guarda en el navegador con `localStorage` y calcula el tiempo offline al volver (con un límite de cuatro horas reales).

## Publicación

GitHub Actions valida la sintaxis del JavaScript, ejecuta comprobaciones de regresión y publica el archivo `index.html` en GitHub Pages al actualizar `main`.

## Tecnología

El juego usa `index.html` con Canvas 2D y un atlas SVG propio en `assets/sprites.svg`. Incluye cuatro poses del personaje, edificios, mobiliario urbano y objetos para los escenarios. Los sprites se dibujan directamente en el mundo y el personaje cambia de pose al caminar, recoger chatarra o estudiar. El suelo y las superficies tienen detalles de textura dibujados en Canvas.\n\nNo necesita motor externo, servidor, base de datos ni APIs de pago. Los recursos son vectoriales y ligeros para que el juego siga funcionando en equipos modestos.
