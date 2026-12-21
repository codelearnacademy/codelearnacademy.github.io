---
layout: lesson
route: typescript
title: 09.2 · Encapsulación, getters y setters
search_title: TypeScript · 09.2 · Encapsulación, getters y setters
search_description: 'La encapsulación protege invariantes a través de una interfaz
  pública. private de TS se comprueba estáticamente, mientras #campo de JS es privado
  en ejecución. Un getter expone lectura y un setter puede validar cambios; no ocultes
  los efectos inesperadamente.'
permalink: /typescript/leccion09/02-encapsulacion-getters-y-setters/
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

<h1>09.2 · Encapsulación, getters y setters</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/01-clases-constructores-e-instancias/' | relative_url }}">← 09.1 Clases, constructores e instancias</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/03-herencia-interfaces-y-composicion/' | relative_url }}">09.3 Herencia, interfaces y composición →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

La encapsulación protege invariantes a través de una interfaz pública. private de TS se comprueba estáticamente, mientras #campo de JS es privado en ejecución. Un getter expone lectura y un setter puede validar cambios; no ocultes los efectos inesperadamente.

**Sintaxis y herramientas:** private, protected, public; get precio(): number; set precio(valor:number). throw new Error(...) informa valor inválido.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion09/09-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion09/09-02.svg' | relative_url }}" alt="Ejemplo visual: Encapsulación, getters y setters" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Encapsulación, getters y setters</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-02/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
class Juego {
  private valor = 0;
  get precio(): number { return this.valor; }
  set precio(nuevo: number) {
    if (!Number.isFinite(nuevo) || nuevo < 0) throw new Error("Precio invalido");
    this.valor = nuevo;
  }
}
const juego = new Juego();
juego.precio = 5;
console.log(juego.precio);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/09-02/ejemplo.js
```

**Resultado esperado:**


```text
5
```

**Cómo interpretar el resultado:**

- private: Estado interno.
- setter: valor interno = 5
- getter: 5

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **private:** Restringe el acceso directo a la propiedad desde fuera de la clase en TypeScript; no es cifrado ni privacidad absoluta en JS.
- **setter:** Controla una escritura: valida primero y solo cambia el valor si es aceptable.
- **getter:** Expone la lectura mediante sintaxis de propiedad sin llamar un método explícito.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No confundas private con una barrera de seguridad frente a datos externos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Implementa una clase Stock con un getter cantidad y un método vender que nunca permita cantidad negativa.

**Resultado que debes alcanzar:**


```text
true true false 0
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/09-02/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
class Stock {
  private unidades = 2;
  get cantidad(): number { return this.unidades; }
  vender(): boolean {
    if (this.unidades === 0) return false;
    this.unidades--; return true;
  }
}
const stock = new Stock();
console.log(stock.vender(), stock.vender(), stock.vender(), stock.cantidad);
```


```bash
npm run compilar
node salida/09-02/solucion.js
```

**Resultado:**


```text
true true false 0
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="09-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="09-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion09/01-clases-constructores-e-instancias/' | relative_url }}">← 09.1 Clases, constructores e instancias</a><a href="{{ '/typescript/leccion09/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion09/03-herencia-interfaces-y-composicion/' | relative_url }}">09.3 Herencia, interfaces y composición →</a></div>
