# Laboratorios TypeScript PIXEL PLAY

Requiere Node.js 22.18 o posterior. Instala las dependencias con npm ci en esta carpeta.

- Lecciones 01–11 de consola (y ejemplos de consola posteriores): npm run compilar; ejecuta node salida/NN-SS/ejemplo.js.
  También se indica cómo compilar un archivo individual con tsc en cada nivel.
- Soluciones: node salida/NN-SS/solucion.js tras compilar.
- JavaScript inicial: node niveles/00-02/ejemplo.js.
- Navegador (a partir de 12): npm run dev; abre la dirección indicada con /niveles/NN-SS/index.html.
- Vitest (11 y 18): npm test -- niveles/NN-SS/ejemplo.test.ts.
- API REST (a partir de 16): desde la carpeta api de la ruta completa, python pixel_play.py --db laboratorio.db --port 8000.
  Usa una base de prácticas desechable. Para escrituras añade --escritura al comando indicado.
- Todos los archivos TypeScript se comprueban con npm run typecheck.
- Los comandos de la lección 00 son de terminal, no se copian al editor como TypeScript.

El mapa de archivos de cada sublección se encuentra en manifest.json. Los ejemplos y sus
soluciones son independientes. El proyecto de los siete hitos es un recurso distinto.
