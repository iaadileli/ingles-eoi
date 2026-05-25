# Inglés EOI · B1

Plan de 21 días para clasificación B1 en la EOI de Madrid (examen 12 jun 2026).

**Webapp**: <https://iaadileli.github.io/ingles-eoi/>

Funciona como PWA: se puede "Añadir a pantalla de inicio" desde el móvil y usar offline.

## Estructura

- `index.html` · shell de la app
- `app.js` · navegación + persistencia del progreso (localStorage)
- `lessons.js` · contenido de las 21 lecciones
- `style.css` · estilos mobile-first
- `sw.js`, `manifest.webmanifest` · soporte PWA / offline
- `lecciones/dia-01.md`, `PLAN.md`, `generar_pdf.py` · materiales originales

## Cómo estudiar

1. Abre el día correspondiente.
2. Haz Grammar Spot, Vocab Boost y Output.
3. Pega tus respuestas en Claude Code → corrección con explicación.
4. Pulsa "Marcar día como completado".
