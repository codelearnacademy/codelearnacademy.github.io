---
layout: lesson
route: typescript
title: 18.3 · Construcción, variables de entorno y entrega
search_title: TypeScript · 18.3 · Construcción, variables de entorno y entrega
search_description: Vite transforma el código fuente durante desarrollo y crea archivos
  estáticos en dist durante build. Las variables VITE_ llegan al cliente, por lo que
  no son secretas. Un README reproducible permite iniciar una API compatible y el
  cliente por separado.
permalink: /typescript/leccion18/03-construccion-variables-de-entorno-y-entrega/
lesson_id: leccion18
lesson_number: '18'
lessons:
- id: concepto
  title: Concepto y sintaxis
- id: ejemplo
  title: Ejemplo práctico
- id: resultado
  title: Ejecución y resultado
- id: practica
  title: Práctica y solución
---

<script src="{{ '/assets/js/typescript-copiar.js' | relative_url }}" defer></script>

<h1>18.3 · Construcción, variables de entorno y entrega</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">← 18.2 Pruebas de transporte y regresión</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><span>Fin del recorrido</span></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Vite transforma el código fuente durante desarrollo y crea archivos estáticos en dist durante build. Las variables VITE_ llegan al cliente, por lo que no son secretas. Un README reproducible permite iniciar una API compatible y el cliente por separado.

**Sintaxis y herramientas:** import.meta.env.VITE_API_URL; npm run build; inspecciona dist. Reinicia dev o reconstruye tras cambiar variables.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion18/18-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion18/18-03.svg' | relative_url }}" alt="Ejemplo visual: Construcción, variables de entorno y entrega" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Construcción, variables de entorno y entrega</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const salida = document.querySelector("#salida");
const base = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
if (salida) salida.textContent = "API: " + base;
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-03/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Configuración</h1><p id="salida"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/18-03/index.html (usa el puerto real de Vite).

**Resultado esperado:**

API: http://127.0.0.1:8000 si no se configura otra.

Para generar el HTML y JavaScript de distribución del ejemplo, desde laboratorios ejecuta:
```bash
npx vite build niveles/18-03 --outDir ../../salida/entrega
```

El script npm run build del laboratorio únicamente comprueba tipos. Los hitos web sí construyen la aplicación con npm run build.

**Cómo interpretar el resultado:**

- Construcción: HTML y JavaScript en salida/entrega.
- Configuración de entorno: Cadena configurada o undefined.
- Valor predeterminado: API: http://127.0.0.1:8000

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Construcción:** Vite transforma TypeScript y agrupa archivos estáticos para servir el resultado desde un servidor web.
- **Configuración de entorno:** VITE_API_URL permite cambiar la URL de API sin cambiar el código fuente; VITE_* es público en el cliente, no almacena secretos.
- **Valor predeterminado:** Si no hay URL configurada, || usa la dirección local indicada; la interfaz permite verificarla.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No publiques el servidor educativo sin controles de producción. No edites directamente dist.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Cambia la URL de prueba y reconstruye. Inspecciona el JS generado y comprueba que no contiene secretos.

**Resultado que debes alcanzar:**

API: http://127.0.0.1:8001 si no se configura otra.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const salida = document.querySelector("#salida");
const base = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";
if (salida) salida.textContent = "API: " + base;
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-03/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><h1>Configuración</h1><p id="salida"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/18-03/solucion.html (usa el puerto real de Vite).

**Resultado:**

API: http://127.0.0.1:8001 si no se configura otra.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="18-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="18-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">← 18.2 Pruebas de transporte y regresión</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><span>Fin del recorrido</span></div>
