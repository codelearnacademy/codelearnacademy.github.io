---
layout: lesson
route: typescript
title: 00.2 · VSCodium y Sublime Text
search_title: TypeScript · 00.2 · VSCodium y Sublime Text
search_description: Un editor permite escribir y guardar código fuente. VSCodium es
  libre y gratuito; Sublime Text se puede evaluar sin coste, pero exige licencia para
  uso continuado. Ambos permiten abrir una carpeta y trabajar con una terminal; el
  compilador es independiente del editor.
permalink: /typescript/leccion00/02-vscodium-y-sublime-text/
lesson_id: leccion00
lesson_number: '00'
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

<h1>00.2 · VSCodium y Sublime Text</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/01-node-js-npm-y-terminal/' | relative_url }}">← 00.1 Node.js, npm y terminal</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/03-npm-dependencias-y-git/' | relative_url }}">00.3 npm, dependencias y Git →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un editor permite escribir y guardar código fuente. VSCodium es libre y gratuito; Sublime Text se puede evaluar sin coste, pero exige licencia para uso continuado. Ambos permiten abrir una carpeta y trabajar con una terminal; el compilador es independiente del editor.

**Sintaxis y herramientas:** VSCodium: Archivo &gt; Abrir carpeta y Terminal &gt; Nueva terminal. Sublime Text: File &gt; Open Folder; abre una terminal externa en esa carpeta. Guarda ejemplo.js y ejecuta Node.js.

- [VSCodium](https://vscodium.com/): editor libre y gratuito. Abre una carpeta desde Archivo → Abrir carpeta; abre la terminal desde Terminal.
- [Sublime Text](https://www.sublimetext.com/download): evaluación gratuita y licencia para uso continuado. Abre la carpeta desde File → Open Folder; emplea una terminal externa en ella.

Elige uno. Guarda el fichero `ejemplo.js` y comprueba su extensión. No necesitas instalar complementos.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion00/00-02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion00/00-02.svg' | relative_url }}" alt="Ejemplo visual: VSCodium y Sublime Text" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: VSCodium y Sublime Text</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.js`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-02/ejemplo.js' | relative_url }}" download>Descargar archivo</a>

```javascript
console.log("PIXEL PLAY");
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
node niveles/00-02/ejemplo.js
```

**Resultado esperado:**


```text
PIXEL PLAY
```

**Cómo interpretar el resultado:**

- Editor: Archivo guardado.
- Ejecución: PIXEL PLAY

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Editor:** VSCodium o Sublime Text guarda texto plano.
- **Ejecución:** Node ejecuta el archivo guardado en terminal.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Si ves MODULE_NOT_FOUND revisa directorio y extensión. No confundas resaltado con ejecución.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea un archivo JavaScript con el nombre de otro videojuego. Guárdalo y ejecútalo.

**Resultado que debes alcanzar:**


```text
Rally
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.js`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-02/solucion.js' | relative_url }}" download>Descargar archivo</a>

```javascript
console.log("Rally");
```


```bash
node niveles/00-02/solucion.js
```

**Resultado:**


```text
Rally
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="00-02-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="00-02-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/01-node-js-npm-y-terminal/' | relative_url }}">← 00.1 Node.js, npm y terminal</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/03-npm-dependencias-y-git/' | relative_url }}">00.3 npm, dependencias y Git →</a></div>
