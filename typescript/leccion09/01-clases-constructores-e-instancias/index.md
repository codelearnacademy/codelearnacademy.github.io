---
layout: lesson
route: typescript
title: 09.1 · Clases, constructores e instancias
search_title: TypeScript · 09.1 · Clases, constructores e instancias
search_description: Una clase define un constructor y métodos; new crea una instancia
  con propiedades propias. Las clases JavaScript usan prototipos; TypeScript comprueba
  sus tipos. No necesitas una clase para cada objeto de datos.
permalink: /typescript/leccion09/01-clases-constructores-e-instancias/
lesson_id: leccion09
lesson_number: 09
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

<h1>09.1 · Clases, constructores e instancias</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/' | relative_url }}">← 08.6 Métodos HTTP y estados con tipos literales</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/02-encapsulacion-getters-y-setters/' | relative_url }}">09.2 Encapsulación, getters y setters →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Una clase define un constructor y métodos; new crea una instancia con propiedades propias. Las clases JavaScript usan prototipos; TypeScript comprueba sus tipos. No necesitas una clase para cada objeto de datos.

**Sintaxis y herramientas:** class Juego { constructor(public titulo: string, public precio: number) {} }. new Juego(...) crea la instancia; this refiere a la instancia al invocar su método.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion09/09-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion09/09-01.svg' | relative_url }}" alt="Ejemplo visual: Clases, constructores e instancias" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Clases, constructores e instancias</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
class Juego {
  constructor(public titulo: string, public precio: number) {}
  etiqueta(): string { return this.titulo + " EUR " + this.precio; }
}
const juego = new Juego("Rally", 5);
console.log(juego.etiqueta());
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/09-01/ejemplo.js
```

**Resultado esperado:**


```text
Rally EUR 5
```

**Cómo interpretar el resultado:**

- Clase: Clase disponible.
- Constructor e instancia: Instancia con título Rally y precio 5.
- Método: Rally EUR 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Clase:** Define un molde para crear instancias con propiedades y métodos.
- **Constructor e instancia:** constructor inicializa los datos; new crea una instancia y llama al constructor. public en parámetros declara propiedades.
- **Método:** Opera sobre el estado de la instancia mediante this.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Las propiedades de una instancia no deben ser variables globales.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea dos instancias y muestra sus etiquetas.

**Resultado que debes alcanzar:**


```text
Rally EUR 5
Prisma EUR 0
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
class Juego {
  constructor(public titulo: string, public precio: number) {}
  etiqueta(): string { return this.titulo + " EUR " + this.precio; }
}
console.log(new Juego("Rally", 5).etiqueta());
console.log(new Juego("Prisma", 0).etiqueta());
```


```bash
npm run compilar
node salida/09-01/solucion.js
```

**Resultado:**


```text
Rally EUR 5
Prisma EUR 0
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="09-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="09-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/' | relative_url }}">← 08.6 Métodos HTTP y estados con tipos literales</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/02-encapsulacion-getters-y-setters/' | relative_url }}">09.2 Encapsulación, getters y setters →</a></div>
