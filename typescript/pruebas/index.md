---
layout: route
route: typescript
title: Guía de pruebas
search_title: TypeScript · Guía de pruebas
search_description: Pruebas de funciones y transporte
permalink: /typescript/pruebas/
---

<script src="{{ '/assets/js/typescript-copiar.js' | relative_url }}" defer></script>

<h1>Pruebas con TypeScript y Vitest</h1>

<div class="cla-badges"><span class="cla-badge">PIXEL PLAY / RECURSOS</span></div>


<div class="cla-lesson-nav"><a href="{{ '/typescript/' | relative_url }}">Volver a la ruta</a></div>


Empieza probando funciones puras (lección 11). Arrange prepara los datos, Act llama a la función, Assert verifica el resultado. Cambia una implementación temporalmente para observar el fallo, restaura y repite.

<a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">Práctica de funciones puras</a>

<a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">Práctica de mocks y HTTP</a>


```bash
npm test
npm run typecheck
```

La prueba unitaria sustituye dependencias. Una prueba HTTP real requiere API y base de pruebas; una E2E exige navegador. No son equivalentes.
