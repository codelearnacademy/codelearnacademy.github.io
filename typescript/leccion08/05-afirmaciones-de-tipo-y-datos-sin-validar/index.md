---
layout: lesson
route: typescript
title: 08.5 · Afirmaciones de tipo y datos sin validar
search_title: TypeScript · 08.5 · Afirmaciones de tipo y datos sin validar
search_description: 'as es una afirmación estática: indica un tipo al compilador,
  pero no convierte ni valida un dato real. unknown exige comprobar su forma. Una
  guarda con predicado devuelve true cuando el valor cumple las condiciones definidas.'
permalink: /typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/
lesson_id: leccion08
lesson_number: 08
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

<h1>08.5 · Afirmaciones de tipo y datos sin validar</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/04-narrowing-unknown-y-guardas/' | relative_url }}">← 08.4 Narrowing, unknown y guardas</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/' | relative_url }}">08.6 Métodos HTTP y estados con tipos literales →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

as es una afirmación estática: indica un tipo al compilador, pero no convierte ni valida un dato real. unknown exige comprobar su forma. Una guarda con predicado devuelve true cuando el valor cumple las condiciones definidas.

**Sintaxis y herramientas:** const dato: unknown; dato as Juego; function esJuego(x: unknown): x is Juego.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion08/08-05.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion08/08-05.svg' | relative_url }}" alt="Ejemplo visual: Afirmaciones de tipo y datos sin validar" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Afirmaciones de tipo y datos sin validar</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-05/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { titulo: string; precio: number }
const recibido: unknown = { titulo: "Rally", precio: "5" };
const supuesto = recibido as Juego;
console.log(typeof supuesto.precio);
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null
    && "titulo" in x && typeof x.titulo === "string"
    && "precio" in x && typeof x.precio === "number";
}
console.log(esJuego(recibido));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/08-05/ejemplo.js
```

**Resultado esperado:**


```text
string
false
```

**Cómo interpretar el resultado:**

- El valor recibido tiene una cadena "5"; as Juego no cambia la cadena, por eso typeof devuelve string.
- La guarda comprueba el tipo real de precio y retorna false.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Una guarda debe comprobar realmente todos los campos que promete. as Juego no garantiza el contrato; tampoco lo hace una interfaz sola.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Cambia el dato a un precio numérico 5, comprueba la guarda y muestra su precio solo si es válida.

**Resultado que debes alcanzar:**


```text
5
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/08-05/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Juego { titulo: string; precio: number }
const recibido: unknown = { titulo: "Rally", precio: 5 };
function esJuego(x: unknown): x is Juego {
  return typeof x === "object" && x !== null
    && "titulo" in x && typeof x.titulo === "string"
    && "precio" in x && typeof x.precio === "number";
}
if (esJuego(recibido)) console.log(recibido.precio);
```


```bash
npm run compilar
node salida/08-05/solucion.js
```

**Resultado:**


```text
5
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="08-05-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="08-05-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/04-narrowing-unknown-y-guardas/' | relative_url }}">← 08.4 Narrowing, unknown y guardas</a><a href="{{ '/typescript/leccion08/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/' | relative_url }}">08.6 Métodos HTTP y estados con tipos literales →</a></div>
