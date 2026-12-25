# Idle Guy Life

Simulador de vida idle para navegador, desarrollado como **HTML, CSS y JavaScript estáticos**.

## Publicar en GitHub Pages

El juego se sirve directamente desde `index.html`. No necesita Node.js, React, servidor, base de datos, cuenta ni API externa para jugar. El flujo de GitHub Actions valida el JavaScript y publica únicamente el archivo HTML.

Para activar la publicación inicial:

1. Entra en **Settings → Pages** del repositorio.
2. En **Build and deployment → Source**, selecciona **GitHub Actions** y guarda el cambio.
3. Abre la pestaña **Actions** y entra en **Deploy Idle Guy Life to GitHub Pages**.
4. Pulsa **Run workflow** y vuelve a pulsar **Run workflow** para confirmar.

Cuando el despliegue termine, el juego estará disponible en:

https://laky912.github.io/Idle-guy/

Los siguientes cambios en la rama `main` se publicarán automáticamente.

## Guardado y progreso idle

La partida se guarda en el almacenamiento local del navegador (`localStorage`). El juego calcula el tiempo transcurrido cuando vuelves a abrirlo, con un límite de 12 horas reales de progreso offline. El guardado pertenece al navegador y dispositivo donde juegas.

## Desarrollo

La página principal es un único archivo autocontenido: `index.html`. Se puede abrir directamente en un navegador o publicar en cualquier hosting estático.
