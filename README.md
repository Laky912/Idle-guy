# Lunaria

**Lunaria** es un juego de simulación social y exploración 2D con pixel art, jugable directamente en el navegador y pensado para equipos modestos.

## Jugar

https://laky912.github.io/Idle-guy/

## Qué puedes hacer

- Explorar el pueblo y sus alrededores con **WASD** o las flechas; usa **E** para interactuar.
- Conocer a siete habitantes, hablar con ellos, hacer regalos y mejorar la afinidad.
- Aceptar encargos, reunir bayas, flores, piedras, madera y peces.
- Trabajar en la cafetería, el jardín o como repartidor: cada turno tiene cuatro tareas y la paga depende de tus aciertos.
- Comprar, vender, consumir objetos y fabricar algunos productos en el taller.
- Cuidar el hambre, la energía, el ánimo y la salud, descansar en casa y ver avanzar los días.
- Personalizar el nombre y el aspecto inicial del personaje.
- Guardar el progreso automáticamente en el navegador.\n- Ajustar calidad gráfica (baja, media y alta) y límite de 30/45/60 FPS.\n- Activar efectos de sonido y música ambiental, y controlar el volumen general.\n- Reasignar las teclas de movimiento, interacción, mochila, misiones, mapa y menú.

## Controles

| Acción | Control |
| --- | --- |
| Moverse | WASD / flechas |
| Interactuar | E |
| Cerrar panel | Escape |
| Móvil | Controles direccionales en pantalla |

## Tecnología y recursos

El juego usa Canvas 2D, JavaScript y 132 sprites PNG de 16×16 del pack Kenney Tiny Town (CC0), incluidos en assets/mmo/kenney-data.js. La licencia CC0 permite uso y modificación; la atribución es opcional. Página oficial: https://kenney.nl/assets/tiny-town. No necesita APIs, compras, cuentas ni servidor para la partida local. El renderizado usa una resolución interna reducida y suavizado desactivado para mantener un estilo pixel art y un consumo moderado.

## Estado multijugador

Esta entrega es una **base MMO-style jugable con habitantes NPC y progresión local**, no un MMO conectado todavía. GitHub Pages solo sirve archivos estáticos: para mostrar jugadores reales en tiempo real, compartir inventarios y persistir un mundo común hay que desplegar además un servidor de juego, autenticación y almacenamiento. No se muestran usuarios falsos como si estuvieran conectados.
