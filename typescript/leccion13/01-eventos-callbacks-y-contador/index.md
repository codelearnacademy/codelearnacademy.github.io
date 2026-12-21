---
layout: lesson
route: typescript
title: 13.1 · Eventos, callbacks y contador
search_title: TypeScript · 13.1 · Eventos, callbacks y contador
search_description: El navegador entrega un evento al listener registrado. addEventListener
  recibe una función, no el resultado de llamarla. Una clausura conserva acceso a
  variables de su ámbito exterior.
permalink: /typescript/leccion13/01-eventos-callbacks-y-contador/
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

<h1>13.1 · Eventos, callbacks y contador</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/03-crear-nodos-y-renderizado-seguro/' | relative_url }}">← 12.3 Crear nodos y renderizado seguro</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/02-propagacion-teclado-y-accesibilidad/' | relative_url }}">13.2 Propagación, teclado y accesibilidad →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

El navegador entrega un evento al listener registrado. addEventListener recibe una función, no el resultado de llamarla. Una clausura conserva acceso a variables de su ámbito exterior.

**Sintaxis y herramientas:** boton.addEventListener(&quot;click&quot;, callback); evento.preventDefault() cancela la acción predeterminada cuando se admite.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion13/13-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion13/13-01.svg' | relative_url }}" alt="Ejemplo visual: Eventos, callbacks y contador" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Eventos, callbacks y contador</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const boton = document.querySelector("#consultar");
const salida = document.querySelector("#salida");
let total = 0;
if (boton && salida) {
  boton.addEventListener("click", () => {
    total++; salida.textContent = String(total);
  });
}
```

**Archivo `index.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-01/index.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><button id="consultar" type="button">Consultar</button><p id="salida" role="status">0</p></main><script type="module" src="./ejemplo.ts"></script></html>
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-01/index.html (usa el puerto real de Vite).

**Resultado esperado:**

Pulsa dos veces: aparece 2.

**Cómo interpretar el resultado:**

- Evento click: Escucha instalada.
- Estado: 1 y después 2.
- Renderizado: Tras dos clics: 2.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Evento click:** Un evento es una notificación; addEventListener registra una función que se ejecutará al ocurrir.
- **Estado:** total conserva el número de clics entre invocaciones; ++ incrementa exactamente una unidad.
- **Renderizado:** Actualiza la vista con el estado actual. String convierte el número en texto.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No registres el mismo listener dentro de render en cada actualización.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea un botón Reiniciar que ponga el contador a cero.

**Resultado que debes alcanzar:**

Dos clics muestran 2; Reiniciar muestra 0.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const boton = document.querySelector("#consultar");
const reinicio = document.querySelector("#reinicio");
const salida = document.querySelector("#salida");
let total = 0;
if (boton && reinicio && salida) {
  boton.addEventListener("click", () => { total++; salida.textContent = String(total); });
  reinicio.addEventListener("click", () => { total = 0; salida.textContent = "0"; });
}
```

**Archivo `solucion.html`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/13-01/solucion.html' | relative_url }}" download>Descargar archivo</a>

```html
<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIXEL PLAY - laboratorio</title><main><button id="consultar" type="button">Consultar</button><button id="reinicio" type="button">Reiniciar</button><p id="salida" role="status">0</p></main><script type="module" src="./solucion.ts"></script></html>
```


```bash
npm run dev
```

Abre http://127.0.0.1:5173/niveles/13-01/solucion.html (usa el puerto real de Vite).

**Resultado:**

Dos clics muestran 2; Reiniciar muestra 0.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="13-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="13-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion12/03-crear-nodos-y-renderizado-seguro/' | relative_url }}">← 12.3 Crear nodos y renderizado seguro</a><a href="{{ '/typescript/leccion13/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion13/02-propagacion-teclado-y-accesibilidad/' | relative_url }}">13.2 Propagación, teclado y accesibilidad →</a></div>
