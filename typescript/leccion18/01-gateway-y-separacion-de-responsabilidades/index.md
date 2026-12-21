---
layout: lesson
route: typescript
title: 18.1 · Gateway y separación de responsabilidades
search_title: TypeScript · 18.1 · Gateway y separación de responsabilidades
search_description: Un gateway define lo que necesita el cliente, no la implementación
  del servidor. Inyectar una dependencia permite cambiar almacenamiento o HTTP. Separa
  dominio, transporte y vista.
permalink: /typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/
lesson_id: leccion18
lesson_number: '18'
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

<h1>18.1 · Gateway y separación de responsabilidades</h1>

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/' | relative_url }}">← 17.5 CRUD tipado con un cliente HTTP y DTO</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">18.2 Pruebas de transporte y regresión →</a></div>


<h2 id="concepto">Concepto y sintaxis</h2>

Un gateway define lo que necesita el cliente, no la implementación del servidor. Inyectar una dependencia permite cambiar almacenamiento o HTTP. Separa dominio, transporte y vista.

**Sintaxis y herramientas:** interface Gateway { listar(): Promise&lt;string[]&gt; }. La función recibe gateway; un doble simple permite probar sin red.

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/typescript/leccion18/18-01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img width="1600" height="1092" style="max-width:100%;height:auto" src="{{ '/assets/images/typescript/leccion18/18-01.svg' | relative_url }}" alt="Ejemplo visual: Gateway y separación de responsabilidades" loading="lazy" decoding="async"></a>
  <details class="cla-img-ayuda"><summary>¿Qué muestra la imagen?</summary><p>Ejemplo visual: Gateway y separación de responsabilidades</p></details>
</figure>


<h2 id="ejemplo">Ejemplo práctico</h2>

**Archivo `ejemplo.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-01/ejemplo.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Gateway { listar(): Promise<string[]> }
async function contar(gateway: Gateway): Promise<number> { return (await gateway.listar()).length; }
const local: Gateway = { listar: async () => ["Rally", "Prisma"] };
console.log(await contar(local));
```


<h2 id="resultado">Ejecuta y comprueba el resultado</h2>


```bash
npm run compilar
node salida/18-01/ejemplo.js
```

**Resultado esperado:**


```text
2
```

**Cómo interpretar el resultado:**

- Gateway: Contrato de acceso.
- Inyección: Usa la implementación local.
- Responsabilidad: 2

<details markdown="1"><summary>Conceptos de apoyo</summary>

- **Gateway:** Interfaz que define cómo acceder a datos sin acoplar la lógica a HTTP, almacenamiento o datos locales.
- **Inyección:** contar recibe el colaborador como parámetro; así se puede sustituir por un proveedor local o remoto.
- **Responsabilidad:** La función contar espera la lista y calcula su longitud sin gestionar fetch ni tocar el DOM.

</details>

<div class="cla-note"><strong>Error habitual y comprobación</strong><p>No permitas que las funciones de vista conozcan URL, cabeceras o base de datos.</p></div>


<h2 id="practica">Ejercicio propuesto</h2>

Prueba con un gateway vacío y otro con tres elementos sin modificar contar.

**Resultado que debes alcanzar:**


```text
0
3
```

<details markdown="1"><summary>Ver solución completa</summary>

**Archivo `solucion.ts`** · <a href="{{ '/assets/proyectos/typescript/laboratorios/niveles/18-01/solucion.ts' | relative_url }}" download>Descargar archivo</a>

```typescript
interface Gateway { listar(): Promise<string[]> }
async function contar(gateway: Gateway): Promise<number> { return (await gateway.listar()).length; }
console.log(await contar({ listar: async () => [] }));
console.log(await contar({ listar: async () => ["A","B","C"] }));
```


```bash
npm run compilar
node salida/18-01/solucion.js
```

**Resultado:**


```text
0
3
```


</details>

**Comprueba tu aprendizaje:** explica cómo funciona el ejemplo y qué ha cambiado en la solución.

<ul class="cla-checklist"><li><label><input type="checkbox" data-pp-progress="18-01-1"><span>He ejecutado y comprendido el ejemplo.</span></label></li><li><label><input type="checkbox" data-pp-progress="18-01-2"><span>He resuelto y comprobado el ejercicio.</span></label></li></ul>

**Documentación:** [Manual de TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html) · [Fetch y HTTP (MDN)](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)

<div class="cla-lesson-nav"><a href="{{ '/typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/' | relative_url }}">← 17.5 CRUD tipado con un cliente HTTP y DTO</a><a href="{{ '/typescript/leccion18/' | relative_url }}">Volver a la lección</a><a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">18.2 Pruebas de transporte y regresión →</a></div>
