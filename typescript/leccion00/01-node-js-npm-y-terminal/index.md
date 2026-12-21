---
layout: lesson
route: typescript
title: 00.1 · Node.js, npm y terminal
search_title: TypeScript · 00.1 · Node.js, npm y terminal
search_description: Node.js ejecuta JavaScript fuera del navegador; npm instala paquetes
  y ejecuta comandos del proyecto. La terminal trabaja en un directorio. Un ejecutable
  se encuentra mediante PATH. El editor guarda texto, no ejecuta por sí mismo.
permalink: /typescript/leccion00/01-node-js-npm-y-terminal/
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

<h1>00.1 · Node.js, npm y terminal</h1>

<div class="cla-lesson-nav"><span>Inicio del recorrido</span><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/02-vscodium-y-sublime-text/' | relative_url }}">00.2 VSCodium y Sublime Text →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Node.js ejecuta JavaScript fuera del navegador; npm instala paquetes y ejecuta comandos del proyecto. La terminal trabaja en un directorio. Un ejecutable se encuentra mediante PATH. El editor guarda texto, no ejecuta por sí mismo.

**Sintaxis y herramientas:** node --version: comprueba la versión instalada; npm --version: comprueba el gestor. cd: cambia de carpeta; pwd (Linux/macOS) o Get-Location (PowerShell): consulta dónde estás.

Instala Node.js 22.18 o posterior desde [Node.js](https://nodejs.org/es). Abre PowerShell, Terminal de macOS o tu terminal de Linux. No necesitas Python hasta la lección 16.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion00/00-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion00/00-01.svg' | relative_url }}" alt="Ejemplo visual: Node.js, npm y terminal" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Node.js, npm y terminal</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `comandos.txt`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-01/comandos.txt' | relative_url }}" download>Descargar archivo</a>

```bash
node --version
npm --version
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>

Ejecuta los comandos de arriba en la terminal, no dentro de un fichero TypeScript.

**Resultado esperado:**

Dos versiones; Node.js debe ser 22.18 o posterior.

**Cómo interpretar el resultado:**

- Node.js: Versión instalada (22.18 o posterior).
- npm: Versión de npm.
- Terminal y PATH: 123

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Node.js:** Motor de ejecución de JavaScript fuera del navegador; permite ejecutar el JavaScript generado por TypeScript.
- **npm:** Gestor de paquetes y comandos del proyecto; instala el compilador local.
- **Terminal y PATH:** La terminal ejecuta comandos en la carpeta actual. PATH contiene las carpetas donde el sistema busca ejecutables.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>Si no se reconoce node, cierra y vuelve a abrir la terminal y revisa PATH. No instales nada dentro de una carpeta de sistema.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Comprueba que Node funciona sin abrir un editor y muestra tu carpeta actual.

**Resultado que debes alcanzar:**

123 y la ruta de trabajo.

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion-comandos.txt`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/00-01/solucion-comandos.txt' | relative_url }}" download>Descargar archivo</a>

```bash
node -e "console.log(123)"
# Linux/macOS: pwd
# PowerShell: Get-Location
```

Ejecuta los comandos de arriba en la terminal, no dentro de un fichero TypeScript.

**Resultado:**

123 y la ruta de trabajo.


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="00-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="00-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)

<div class="cla-lesson-nav"><span>Inicio del recorrido</span><a href="{{ '/typescript/leccion00/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion00/02-vscodium-y-sublime-text/' | relative_url }}">00.2 VSCodium y Sublime Text →</a></div>
