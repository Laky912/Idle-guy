# Idle Guy Life

Simulador de vida idle para navegador, desarrollado como **HTML, CSS y JavaScript estáticos**.

## Jugar

https://laky912.github.io/Idle-guy/

## Publicación en GitHub Pages

El juego se sirve directamente desde `index.html`. No necesita Node.js, React, servidor, base de datos, cuenta ni API externa para jugar.

Para activar Pages por primera vez:

1. Entra en **Settings → Pages** del repositorio.
2. En **Build and deployment → Source**, selecciona **GitHub Actions** y guarda.
3. El flujo **Deploy Idle Guy Life to GitHub Pages** se ejecuta automáticamente con los cambios de `main`.
4. Para volver a publicarlo manualmente, abre **Actions → Deploy Idle Guy Life to GitHub Pages → Run workflow**.

El flujo comprueba la sintaxis del JavaScript, ejecuta pruebas de regresión y publica solo `index.html` y `.nojekyll`.

## Características

- Personaje personalizable con nombre, personalidad y apariencia.
- Tiempo idle, calendario y progreso offline limitado a 12 horas reales.
- Necesidades, salud, felicidad y habilidades.
- Trabajos, salarios, ascensos y actividades.
- Amistades, relaciones, eventos y objetivos.
- Vivienda y logros.
- Guardado automático en el navegador mediante `localStorage`.

El guardado se almacena en el navegador y dispositivo donde juegas; no se sincroniza entre dispositivos.

## Desarrollo

La versión publicada es un único archivo autocontenido: `index.html`. Puede abrirse directamente en un navegador o publicarse en cualquier hosting estático.
