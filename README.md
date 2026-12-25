# Idle Guy Life

Un simulador de vida idle jugable en navegador, creado con **HTML, CSS, JavaScript y Canvas 2D**. La pantalla principal es un escenario de juego con personaje controlable, lugares, actividades y menús.

## Jugar

https://laky912.github.io/Idle-guy/

## Cómo se juega

- Empieza sin dinero y sin empleo, en la calle o en una habitación con tus padres.
- Muévete por el escenario con **WASD o las flechas**. En móvil puedes usar los controles direccionales.
- Recoge chatarra, come, busca trabajo y completa turnos.
- Compra ropa, alquila una habitación, estudia y mejora tus habilidades.
- Haz amistades, cuida tu salud y disfruta de actividades de ocio.
- El tiempo, los días, los meses, la edad, los eventos y los ingresos avanzan en segundo plano.

## Tutorial

La primera partida incluye una guía interactiva de Mía. Enseña a moverte, conseguir dinero, comer, solicitar tu primer empleo y hacer un turno. Después presenta la tienda, la vivienda, los estudios y las relaciones. Se puede saltar y volver a abrir desde el botón **?**.

## Gráficos y controles

El personaje usa una hoja SVG de ocho poses en `assets/player.svg`: espera, dos pasos de caminar, interacción, recoger/limpiar, leer, comer y descansar. La animación de caminar solo se reproduce al desplazarse; la dirección horizontal se refleja según el sentido. La posición y el lugar actual se guardan en la partida.

Los escenarios usan el atlas `assets/sprites.svg` y texturas dibujadas en Canvas: ladrillo, tejado, cristal, hormigón, asfalto, césped, madera, tela y baldosa. Todo se carga localmente y está pensado para equipos modestos.

## Guardado y publicación

La partida se guarda en el navegador con `localStorage` y calcula el tiempo offline al volver (con un límite de cuatro horas reales). GitHub Actions valida el JavaScript, ejecuta pruebas de regresión y publica el juego en GitHub Pages al actualizar `main`.

No necesita servidor, base de datos ni APIs de pago.
