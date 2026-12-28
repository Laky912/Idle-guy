# Lunaria

**Lunaria** es un juego de simulación social y exploración 2D con pixel art, jugable directamente en el navegador y pensado para equipos modestos.

## Jugar

https://laky912.github.io/Idle-guy/

## Qué puedes hacer

- Explorar el mapa ampliado de 88 × 64 casillas con **WASD** o las flechas; usa **E** para interactuar. La zona oriental añade el Mirador del Alba, el Bosque Oriental y la Costa de la Bruma.
- Conocer a siete habitantes, hablar con ellos, hacer regalos y mejorar la afinidad.
- Aceptar encargos, reunir bayas, flores, piedras, madera y peces, cosechar zanahorias, tomates, maíz y calabazas, recoger huevos frescos y explorar la Cripta olvidada.
- Trabajar en la cafetería, el jardín, la huerta o como repartidor; la granja también tiene su propio turno remunerado. Cada turno tiene cuatro tareas y la paga depende de tus aciertos.
- Explorar la Cripta olvidada, abrir cofres, extraer piedras lunares y luchar contra criaturas. Derrota al guardián, activa el sello con tres piedras lunares y abre la cámara secreta. La posición del pueblo se conserva al entrar y salir.
- Comprar, vender, consumir objetos y fabricar algunos productos en el taller.
- Cuidar el hambre, la energía, el ánimo y la salud, descansar en casa y ver avanzar los días.
- Personalizar el nombre, ocho tonos de piel, ocho peinados, diez conjuntos de ropa y seis accesorios; puedes cambiar la apariencia desde el panel del personaje.
- Guardar el progreso automáticamente en el navegador.
- Jugar a pantalla completa dentro del navegador, con accesos de personaje, mochila, misiones, mapa, trabajos y configuración en la barra superior.
- Ajustar calidad gráfica (baja, media y alta) y límite de 30/45/60 FPS.
- Activar efectos de sonido y música ambiental, y controlar el volumen general.
- Reasignar las teclas de movimiento, interacción, mochila, misiones, mapa y menú.

## Controles

| Acción | Control |
| --- | --- |
| Moverse | WASD / flechas |
| Interactuar | E |
| Cerrar panel | Escape |
| Móvil | Controles direccionales en pantalla |

## Tecnología y recursos

El juego usa Canvas 2D y JavaScript. El mapa exterior usa un atlas original `assets/lunaria-pixel-pack.svg` con terreno y decoración dibujados a píxel, organizado en celdas exactas de 16×16 para que caminos, hierba y objetos queden alineados a la cuadrícula. Se combina con 396 sprites PNG de 16×16 de Kenney Tiny Town, Tiny Farm y Tiny Dungeon (CC0), incluidos localmente en assets/mmo. La lámina `assets/lunaria_tileset.png` queda conservada como referencia visual, no se reduce a casillas de terreno. Los tres packs permiten uso y modificación sin coste; la atribución es opcional. Páginas oficiales: https://kenney.nl/assets/tiny-town, https://kenney.nl/assets/tiny-farm y https://kenney.nl/assets/tiny-dungeon. La cripta es una escena independiente: guarda la posición del jugador, permite abrir un cofre, extraer cristales y combatir criaturas antes de volver al pueblo. No necesita APIs, compras, cuentas ni servidor para la partida local. El renderizado usa una resolución interna reducida y suavizado desactivado para mantener un estilo pixel art y un consumo moderado.

## Estado multijugador

Esta entrega es una **base MMO-style jugable con habitantes NPC y progresión local**, no un MMO conectado todavía. GitHub Pages solo sirve archivos estáticos: para mostrar jugadores reales en tiempo real, compartir inventarios y persistir un mundo común hay que desplegar además un servidor de juego, autenticación y almacenamiento. No se muestran usuarios falsos como si estuvieran conectados.
