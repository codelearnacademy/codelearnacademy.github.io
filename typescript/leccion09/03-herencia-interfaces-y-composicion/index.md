---
layout: lesson
route: typescript
title: 09.3 · Herencia, interfaces y composición
search_title: TypeScript · 09.3 · Herencia, interfaces y composición
search_description: extends reutiliza comportamiento de una clase base; override reemplaza
  un método. Una clase abstracta no se instancia directamente; una interfaz define
  una capacidad. Composición recibe colaboradores en lugar de heredar por conveniencia.
permalink: /typescript/leccion09/03-herencia-interfaces-y-composicion/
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

<h1>09.3 · Herencia, interfaces y composición</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/02-encapsulacion-getters-y-setters/' | relative_url }}">← 09.2 Encapsulación, getters y setters</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/01-funciones-e-interfaces-genericas/' | relative_url }}">10.1 Funciones e interfaces genéricas →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

extends reutiliza comportamiento de una clase base; override reemplaza un método. Una clase abstracta no se instancia directamente; una interfaz define una capacidad. Composición recibe colaboradores en lugar de heredar por conveniencia.

**Sintaxis y herramientas:** abstract class ..., extends, super, implements. Si distintas implementaciones cumplen una interfaz, el consumidor no necesita conocer sus clases.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion09/09-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion09/09-03.svg' | relative_url }}" alt="Ejemplo visual: Herencia, interfaces y composición" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Herencia, interfaces y composición</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-03/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Etiquetable { etiqueta(): string }
abstract class Producto implements Etiquetable {
  constructor(protected titulo: string) {}
  abstract etiqueta(): string;
}
class Juego extends Producto {
  override etiqueta(): string { return "Juego: " + this.titulo; }
}
function mostrar(x: Etiquetable): void { console.log(x.etiqueta()); }
mostrar(new Juego("Rally"));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/09-03/ejemplo.js
```

**Resultado esperado:**


```text
Juego: Rally
```

**Cómo interpretar el resultado:**

- Interfaz y abstract: No se instancia directamente.
- Herencia y override: Juego: Rally
- Polimorfismo y composición: Juego: Rally

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Interfaz y abstract:** Una interfaz exige una operación; una clase abstracta puede compartir implementación y exigir métodos concretos.
- **Herencia y override:** extends hereda de una base; override documenta y comprueba la sustitución de un método.
- **Polimorfismo y composición:** Una función depende del contrato Etiquetable, no de una clase concreta. También se puede componer un objeto con colaboradores en vez de heredar.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Evita heredar para compartir una sola función; composición suele reducir acoplamiento.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una clase Catalogo que reciba un Etiquetable y devuelva su etiqueta sin heredar.

**Resultado que debes alcanzar:**


```text
Rally
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-03/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Etiquetable { etiqueta(): string }
class Catalogo {
  constructor(private juego: Etiquetable) {}
  mostrar(): string { return this.juego.etiqueta(); }
}
const juego: Etiquetable = { etiqueta: () => "Rally" };
console.log(new Catalogo(juego).mostrar());
```


```bash
npm run compilar
node salida/09-03/solucion.js
```

**Resultado:**


```text
Rally
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="09-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="09-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/02-encapsulacion-getters-y-setters/' | relative_url }}">← 09.2 Encapsulación, getters y setters</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion10/01-funciones-e-interfaces-genericas/' | relative_url }}">10.1 Funciones e interfaces genéricas →</a></div>
