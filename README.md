# Idle Guy Life

Simulador de vida idle para navegador, desarrollado como **HTML, CSS y JavaScript estáticos**.

## GitHub Pages

El juego se sirve directamente desde `index.html`. No necesita Node.js, React, servidor, base de datos, cuenta ni API externa para jugar.

1. Entra en **Settings → Pages** del repositorio.
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente. Si el flujo ya lo ha activado, este paso aparecerá configurado.
3. El flujo de despliegue publica la web automáticamente cada vez que se actualiza la rama `main`.
4. Cuando termine la primera ejecución, abre:

   https://laky912.github.io/Idle-guy/

## Guardado

La partida se guarda en el almacenamiento local del navegador (`localStorage`). El juego calcula el tiempo transcurrido cuando vuelves a abrirlo, con un límite de progreso offline para evitar saltos desproporcionados.

## Desarrollo

La página principal es un único archivo autocontenido: `index.html`. Se puede abrir directamente en un navegador o publicar en cualquier hosting estático.
