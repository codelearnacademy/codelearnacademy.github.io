---
layout: lesson
route: typescript
title: 05.3 · Funciones anónimas, flecha y callbacks
search_title: TypeScript · 05.3 · Funciones anónimas, flecha y callbacks
search_description: 'Una función también es un valor. Una función flecha es una sintaxis
  concisa; no tiene su propio this. Un callback se pasa para que otra función lo invoque.
  Puede ser síncrono: no todas las callbacks son asíncronas.'
permalink: /typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/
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

<h1>05.3 · Funciones anónimas, flecha y callbacks</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/02-parametros-opcionales-y-predeterminados/' | relative_url }}">← 05.2 Parámetros opcionales y predeterminados</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/01-arrays-indices-y-recorrido/' | relative_url }}">06.1 Arrays, índices y recorrido →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una función también es un valor. Una función flecha es una sintaxis concisa; no tiene su propio this. Un callback se pasa para que otra función lo invoque. Puede ser síncrono: no todas las callbacks son asíncronas.

**Sintaxis y herramientas:** const doble = (n: number): number =&gt; n * 2; tipo de función (n: number) =&gt; number. Las llaves requieren return si se devuelve un valor.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion05/05-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion05/05-03.svg' | relative_url }}" alt="Ejemplo visual: Funciones anónimas, flecha y callbacks" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Funciones anónimas, flecha y callbacks</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
const doble = (n: number): number => n * 2;
const triple = function (n: number): number { return n * 3; };
function aplicar(n: number, operacion: (n: number) => number): number {
  return operacion(n);
}
console.log(aplicar(5, doble), aplicar(5, triple));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/05-03/ejemplo.js
```

**Resultado esperado:**


```text
10 15
```

**Cómo interpretar el resultado:**

- Función flecha: doble(5) = 10
- Función anónima: triple(5) = 15
- Callback: 10

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Función flecha:** =&gt; crea una función; en un cuerpo de expresión el retorno es implícito.
- **Función anónima:** function sin nombre puede guardarse en una variable; un cuerpo con llaves necesita return para devolver un valor.
- **Callback:** Una función se pasa como argumento y se invoca desde otra. El tipo (n: number) =&gt; number describe su contrato.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>aplicar(8, incrementar()) invoca antes de pasar; aquí se debe entregar la función.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Pasa un callback que sume uno a aplicar y prueba 8.

**Resultado que debes alcanzar:**


```text
9
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/05-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
function aplicar(n: number, operacion: (n: number) => number): number {
  return operacion(n);
}
const incrementar = (n: number): number => n + 1;
console.log(aplicar(8, incrementar));
```


```bash
npm run compilar
node salida/05-03/solucion.js
```

**Resultado:**


```text
9
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="05-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="05-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion05/02-parametros-opcionales-y-predeterminados/' | relative_url }}">← 05.2 Parámetros opcionales y predeterminados</a><a href="{{ '/typescript/leccion05/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion06/01-arrays-indices-y-recorrido/' | relative_url }}">06.1 Arrays, índices y recorrido →</a></div>
