---
layout: lesson
route: typescript
title: 16.4 · Validar contratos JSON con Zod
search_title: TypeScript · 16.4 · Validar contratos JSON con Zod
search_description: Zod comprueba valores en tiempo de ejecución a partir de un esquema.
  z.infer deriva el tipo estático del esquema; safeParse devuelve éxito con data o
  error con información. parse puede lanzar una excepción. El ejemplo usa datos simulados
  sin servidor.
permalink: /typescript/leccion16/04-validar-contratos-json-con-zod/
lesson_id: leccion16
lesson_number: '16'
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

<h1>16.4 · Validar contratos JSON con Zod</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/03-http-desde-navegador-y-cors/' | relative_url }}">← 16.3 HTTP desde navegador y CORS</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/05-cliente-http-generico-con-validacion/' | relative_url }}">16.5 Cliente HTTP genérico con validación →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Zod comprueba valores en tiempo de ejecución a partir de un esquema. z.infer deriva el tipo estático del esquema; safeParse devuelve éxito con data o error con información. parse puede lanzar una excepción. El ejemplo usa datos simulados sin servidor.

**Sintaxis y herramientas:** import { z } from &quot;zod&quot;; z.object; z.number().nonnegative(); z.infer; esquema.safeParse(valor).

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion16/16-04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="811" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion16/16-04.svg' | relative_url }}" alt="Ejemplo visual: Validar contratos JSON con Zod" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Validar contratos JSON con Zod</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-04/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { z } from "zod";
const esquema = z.object({
  id: z.number().int().positive(),
  titulo: z.string().min(1),
  precio: z.number().nonnegative()
});
type Juego = z.infer<typeof esquema>;
const dato: unknown = { id: 1, titulo: "Rally", precio: 5 };
const resultado = esquema.safeParse(dato);
if (resultado.success) {
  const juego: Juego = resultado.data;
  console.log(juego.titulo, juego.precio);
}
console.log(esquema.safeParse({ id: 2, titulo: "Prisma", precio: "0" }).success);
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/16-04/ejemplo.js
```

**Resultado esperado:**


```text
Rally 5
false
```

**Cómo interpretar el resultado:**

- safeParse comprueba id positivo, título no vacío y precio numérico no negativo.
- La primera entrada es válida, por eso data contiene Rally y 5.
- La segunda tiene una cadena "0", no un número, y success es false.

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>El esquema valida los campos declarados; este es un resumen educativo, no el contrato completo del servidor. Zod requiere instalar la dependencia, incluida en package.json.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Comprueba una entrada con precio 0 y otra con precio -1. Imprime éxito o fallo.

**Resultado que debes alcanzar:**


```text
true
false
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/16-04/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
import { z } from "zod";
const esquema = z.object({
  id: z.number().int().positive(), titulo: z.string().min(1), precio: z.number().nonnegative()
});
console.log(esquema.safeParse({ id: 1, titulo: "Rally", precio: 0 }).success);
console.log(esquema.safeParse({ id: 2, titulo: "Prisma", precio: -1 }).success);
```


```bash
npm run compilar
node salida/16-04/solucion.js
```

**Resultado:**


```text
true
false
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="16-04-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="16-04-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Zod](https://zod.dev/) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion16/03-http-desde-navegador-y-cors/' | relative_url }}">← 16.3 HTTP desde navegador y CORS</a><a href="{{ '/typescript/leccion16/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion16/05-cliente-http-generico-con-validacion/' | relative_url }}">16.5 Cliente HTTP genérico con validación →</a></div>
