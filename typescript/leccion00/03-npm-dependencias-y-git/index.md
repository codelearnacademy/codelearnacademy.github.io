---
layout: lesson
route: typescript
title: 00.3 · npm, dependencias y Git
search_title: TypeScript · 00.3 · npm, dependencias y Git
search_description: package.json identifica el proyecto y sus dependencias; package-lock.json
  fija las resoluciones; npm ci instala las versiones fijadas. Git registra versiones;
  git add prepara y git commit confirma. No se incluyen dependencias ni salida generada
  en el repositorio.
permalink: /typescript/leccion00/03-npm-dependencias-y-git/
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

<h1>00.3 · npm, dependencias y Git</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/02-vscodium-y-sublime-text/' | relative_url }}">← 00.2 VSCodium y Sublime Text</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/' | relative_url }}">00.4 Crear un proyecto con npm y tsx →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

package.json identifica el proyecto y sus dependencias; package-lock.json fija las resoluciones; npm ci instala las versiones fijadas. Git registra versiones; git add prepara y git commit confirma. No se incluyen dependencias ni salida generada en el repositorio.

**Sintaxis y herramientas:** En el ZIP de laboratorios, npm ci instala TypeScript y las herramientas que se estudiarán más adelante. npm exec tsc -- --version consulta el compilador local. git init inicia un repositorio en una carpeta nueva.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion00/00-03.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion00/00-03.svg' | relative_url }}" alt="Ejemplo visual: npm, dependencias y Git" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: npm, dependencias y Git</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `comandos.txt`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-03/comandos.txt' | relative_url }}" download>Descargar archivo</a>

```bash
npm ci
npm exec tsc -- --version
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Descarga el <a href="{{ '/assets/proyectos/typescript/laboratorios.zip' | relative_url }}" download>ZIP de laboratorios</a>, descomprímelo y abre la carpeta laboratorios. Junto a package.json, ejecuta las instrucciones anteriores.

**Resultado esperado:**

Dependencias instaladas y versión del compilador.

**Cómo interpretar el resultado:**

- package.json: Dependencias instaladas.
- Compilador local: Versión del compilador.
- Git: Estado de la carpeta de trabajo.

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **package.json:** Declara el proyecto, dependencias y scripts; npm ci usa también package-lock.json para una instalación reproducible.
- **Compilador local:** npm exec ejecuta el paquete tsc instalado en el proyecto, evitando depender de una instalación global.
- **Git:** Registra cambios; init inicia un repositorio, add prepara cambios, commit crea una revisión y status informa del estado.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>npm ci requiere estar junto a package.json y package-lock.json. No inicialices un repositorio dentro de otro.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Crea una carpeta vacía distinta de laboratorios, inicializa Git y consulta el estado. Añade un README propio y prepara el archivo.

**Resultado que debes alcanzar:**

README.md aparece preparado para el primer commit.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion-comandos.txt`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-03/solucion-comandos.txt' | relative_url }}" download>Descargar archivo</a>

```bash
git init
# Crea README.md con el editor antes del siguiente comando
git add README.md
git status
```

Ejecuta los comandos en una carpeta nueva, distinta de laboratorios. Crea README.md con el editor antes de git add.

**Resultado:**

README.md aparece preparado para el primer commit.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="00-03-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="00-03-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion00/02-vscodium-y-sublime-text/' | relative_url }}">← 00.2 VSCodium y Sublime Text</a><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/' | relative_url }}">00.4 Crear un proyecto con npm y tsx →</a></div>
