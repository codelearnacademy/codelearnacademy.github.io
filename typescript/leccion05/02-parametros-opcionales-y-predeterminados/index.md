---
layout: lesson
route: typescript
title: 05.2 · Parámetros opcionales y predeterminados
search_title: TypeScript · 05.2 · Parámetros opcionales y predeterminados
search_description: Un parámetro opcional puede faltar; su valor debe contemplar undefined.
  Un valor predeterminado se utiliza si el argumento es undefined o se omite. Los
  parámetros obligatorios preceden a los opcionales.
permalink: /typescript/leccion05/02-parametros-opcionales-y-predeterminados/
lesson_id: leccion05
lesson_number: '05'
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

<h1>05.2 · Parámetros opcionales y predeterminados</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/01-declaracion-parametros-y-retorno/' | relative_url }}">← 05.1 Declaración, parámetros y retorno</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/' | relative_url }}">05.3 Funciones anónimas, flecha y callbacks →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un parámetro opcional puede faltar; su valor debe contemplar undefined. Un valor predeterminado se utiliza si el argumento es undefined o se omite. Los parámetros obligatorios preceden a los opcionales.

**Sintaxis y herramientas:** function etiqueta(titulo: string, genero?: string): string; function total(precio: number, cantidad = 1): number.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion05/05-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion05/05-02.svg' | relative_url }}" alt="Ejemplo visual: Parámetros opcionales y predeterminados" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Parámetros opcionales y predeterminados</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function etiqueta(titulo: string, genero?: string): string {
  return titulo + " - " + (genero ?? "Sin genero");
}
function total(precio: number, cantidad = 1): number { return precio * cantidad; }
console.log(etiqueta("Rally"));
console.log(total(5), total(5, 3));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/05-02/ejemplo.js
```

**Resultado esperado:**


```text
Rally - Sin genero
5 15
```

**Cómo interpretar el resultado:**

- Parámetro opcional: Rally - Sin genero
- Parámetro predeterminado: 5
- Argumento explícito: 15

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Parámetro opcional:** ? indica que el argumento puede omitirse. Dentro de la función su valor puede ser undefined.
- **Parámetro predeterminado:** = 1 asigna un valor por defecto cuando no se aporta argumento o se pasa undefined.
- **Argumento explícito:** El valor aportado sustituye el valor por defecto; no equivale a omitirlo.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Un parámetro opcional no es automáticamente una cadena vacía.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una función con descuento predeterminado de 0 y calcula 10 sin descuento y con 20%.

**Resultado que debes alcanzar:**


```text
10 8
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function precioFinal(precio: number, descuento = 0): number {
  return precio * (1 - descuento / 100);
}
console.log(precioFinal(10), precioFinal(10, 20));
```


```bash
npm run compilar
node salida/05-02/solucion.js
```

**Resultado:**


```text
10 8
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="05-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="05-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/01-declaracion-parametros-y-retorno/' | relative_url }}">← 05.1 Declaración, parámetros y retorno</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/' | relative_url }}">05.3 Funciones anónimas, flecha y callbacks →</a></div>
