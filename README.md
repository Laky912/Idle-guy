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

GitHub Actions valida la sintaxis del JavaScript, ejecuta comprobaciones de regresión y publica el juego en GitHub Pages al actualizar `main`.

## Tecnología y gráficos

El juego combina Canvas 2D y un atlas SVG original en `assets/sprites.svg`. Los escenarios usan materiales dibujados en el propio Canvas: ladrillo, tejado, cristal, hormigón, asfalto, césped, madera, tela y baldosa. Hay iluminación ambiental según la hora, ventanas cálidas al anochecer, reflejos y decoración interior (escritorio, monitor, lámpara, estantería, alfombra y cama).

Los recursos se dibujan localmente, sin motor externo, servidor, base de datos ni APIs de pago. El estilo está optimizado para seguir funcionando en equipos modestos.
