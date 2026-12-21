---
layout: lesson
route: typescript
title: 13.2 · Propagación, teclado y accesibilidad
search_title: TypeScript · 13.2 · Propagación, teclado y accesibilidad
search_description: Un evento puede propagarse desde el objetivo al contenedor. target
  refiere al objetivo; currentTarget al elemento cuyo listener se ejecuta. Elementos
  nativos button y label facilitan teclado y nombre accesible.
permalink: /typescript/leccion13/02-propagacion-teclado-y-accesibilidad/
lesson_id: leccion13
lesson_number: '13'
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

<h1>13.2 · Propagación, teclado y accesibilidad</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/01-eventos-callbacks-y-contador/' | relative_url }}">← 13.1 Eventos, callbacks y contador</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/03-estado-filtros-y-funcion-de-render/' | relative_url }}">13.3 Estado, filtros y función de render →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un evento puede propagarse desde el objetivo al contenedor. target refiere al objetivo; currentTarget al elemento cuyo listener se ejecuta. Elementos nativos button y label facilitan teclado y nombre accesible.

**Sintaxis y herramientas:** event.target, event.currentTarget, event.stopPropagation(); keydown y click. Un role=status comunica cambios sin depender del color.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion13/13-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion13/13-02.svg' | relative_url }}" alt="Ejemplo visual: Propagación, teclado y accesibilidad" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Propagación, teclado y accesibilidad</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const panel = document.querySelector("#panel");
const boton = document.querySelector("#boton");
const salida = document.querySelector("#salida");
if (panel && boton && salida) {
  boton.addEventListener("click", () => { salida.textContent = "Boton"; });
  panel.addEventListener("click", (evento) => { salida.textContent += " | Panel: " + (evento.target === boton); });
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-02/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><section id="panel"><button id="boton" type="button">Pulsar</button></section><p id="salida" role="status"></p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-02/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Clic o Enter en el botón: Boton | Panel: true.

**Cómo interpretar el resultado:**

- Propagación: Se ejecutan ambos manejadores.
- target y currentTarget: true en el clic del botón.
- Teclado y semántica: Boton | Panel: true

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Propagación:** Un clic en un hijo puede ascender a sus elementos ancestros (bubbling); no implica que existan dos clics físicos.
- **target y currentTarget:** target es el elemento donde se originó el evento; currentTarget es el que tiene el manejador actual.
- **Teclado y semántica:** Un button nativo admite activación por teclado. No sustituirlo por un div sin interacción accesible.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No reemplaces un botón nativo con div clicable; usa stopPropagation solo con intención.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Impide la propagación del botón y comprueba la salida.

**Resultado que debes alcanzar:**

Boton.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const panel = document.querySelector("#panel");
const boton = document.querySelector("#boton");
const salida = document.querySelector("#salida");
if (panel && boton && salida) {
  boton.addEventListener("click", (evento) => { evento.stopPropagation(); salida.textContent = "Boton"; });
  panel.addEventListener("click", () => { salida.textContent += " | Panel"; });
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-02/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><section id="panel"><button id="boton" type="button">Pulsar</button></section><p id="salida" role="status"></p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-02/solucion.html (usa el puerto real de Vite).

**Resultado:**

Boton.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="13-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="13-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion13/01-eventos-callbacks-y-contador/' | relative_url }}">← 13.1 Eventos, callbacks y contador</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/03-estado-filtros-y-funcion-de-render/' | relative_url }}">13.3 Estado, filtros y función de render →</a></div>
