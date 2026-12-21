---
layout: lesson
route: typescript
title: 10.2 · Restricciones, keyof y typeof
search_title: TypeScript · 10.2 · Restricciones, keyof y typeof
search_description: T extends ... limita la forma aceptada. keyof T forma la unión
  de claves estáticas; T[K] expresa el tipo de la propiedad elegida. typeof en posición
  de tipo consulta el tipo, en una expresión devuelve una cadena.
permalink: /typescript/leccion10/02-restricciones-keyof-y-typeof/
lesson_id: leccion10
lesson_number: '10'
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

<h1>10.2 · Restricciones, keyof y typeof</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/01-funciones-e-interfaces-genericas/' | relative_url }}">← 10.1 Funciones e interfaces genéricas</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/03-partial-pick-omit-y-record/' | relative_url }}">10.3 Partial, Pick, Omit y Record →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

T extends ... limita la forma aceptada. keyof T forma la unión de claves estáticas; T[K] expresa el tipo de la propiedad elegida. typeof en posición de tipo consulta el tipo, en una expresión devuelve una cadena.

**Sintaxis y herramientas:** function leer&lt;T,K extends keyof T&gt;(objeto:T, clave:K):T[K]. type Juego = typeof muestra; no existe como constructor.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion10/10-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion10/10-02.svg' | relative_url }}" alt="Ejemplo visual: Restricciones, keyof y typeof" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Restricciones, keyof y typeof</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const juego = { titulo: "Rally", precio: 5 };
function leer<T, K extends keyof T>(objeto: T, clave: K): T[K] { return objeto[clave]; }
console.log(leer(juego, "titulo"), leer(juego, "precio"));
console.log(typeof juego.precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/10-02/ejemplo.js
```

**Resultado esperado:**


```text
Rally 5
number
```

**Cómo interpretar el resultado:**

- keyof: "titulo" | "precio"
- Restricción extends: Rally
- Acceso indexado y typeof: number

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **keyof:** Obtiene la unión de claves estáticas de un tipo de objeto.
- **Restricción extends:** K extends keyof T impide solicitar una clave que no pertenezca a T.
- **Acceso indexado y typeof:** T[K] expresa el tipo de la propiedad; typeof en una expresión JavaScript devuelve el tipo en ejecución, en contexto de tipo obtiene el tipo estático.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>keyof no comprueba una cadena recibida de un formulario; hay que validarla.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Reutiliza leer con un objeto reseña y consulta puntuacion. Intenta una clave inexistente solo en una copia.

**Resultado que debes alcanzar:**


```text
5
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/10-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function leer<T, K extends keyof T>(objeto: T, clave: K): T[K] { return objeto[clave]; }
const resenia = { id: 1, puntuacion: 5 };
console.log(leer(resenia, "puntuacion"));
```


```bash
npm run compilar
node salida/10-02/solucion.js
```

**Resultado:**


```text
5
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="10-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="10-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion10/01-funciones-e-interfaces-genericas/' | relative_url }}">← 10.1 Funciones e interfaces genéricas</a><a href="{{ '/typescript/leccion10/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/03-partial-pick-omit-y-record/' | relative_url }}">10.3 Partial, Pick, Omit y Record →</a></div>
