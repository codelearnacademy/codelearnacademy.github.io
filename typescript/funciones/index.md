---
layout: route
route: typescript
title: Biblioteca de funciones
search_title: TypeScript · Biblioteca de funciones
search_description: Biblioteca de funciones
permalink: /typescript/funciones/
---

<script src="{{ '/assets/js/typescript-copiar.js' | relative_url }}" defer></script>

<h1>Biblioteca de funciones y conceptos</h1>

<a href="{{ '/typescript/' | relative_url }}">Volver a la ruta</a>

## 00 · Entorno de desarrollo

- <a href="{{ '/typescript/leccion00/01-node-js-npm-y-terminal/' | relative_url }}">Node.js, npm y terminal</a> — node --version: comprueba la versión instalada; npm --version: comprueba el gestor. cd: cambia de carpeta; pwd (Linux/macOS) o Get-Location (PowerShell): consulta dónde estás.
- <a href="{{ '/typescript/leccion00/02-vscodium-y-sublime-text/' | relative_url }}">VSCodium y Sublime Text</a> — VSCodium: Archivo &gt; Abrir carpeta y Terminal &gt; Nueva terminal. Sublime Text: File &gt; Open Folder; abre una terminal externa en esa carpeta. Guarda ejemplo.js y ejecuta Node.js.
- <a href="{{ '/typescript/leccion00/03-npm-dependencias-y-git/' | relative_url }}">npm, dependencias y Git</a> — En el ZIP de laboratorios, npm ci instala TypeScript y las herramientas que se estudiarán más adelante. npm exec tsc -- --version consulta el compilador local. git init inicia un repositorio en una carpeta nueva.
- <a href="{{ '/typescript/leccion00/04-crear-un-proyecto-con-npm-y-tsx/' | relative_url }}">Crear un proyecto con npm y tsx</a> — npm init -y; npm install -D typescript@5.8.3 tsx@4.20.6; npx tsx ejemplo.ts; npx tsc --noEmit --strict --target ES2022 ejemplo.ts.

## 01 · JavaScript y TypeScript

- <a href="{{ '/typescript/leccion01/01-primer-programa-y-comentarios/' | relative_url }}">Primer programa y comentarios</a> — console.log(valor): imprime un valor; las cadenas usan comillas; el punto y coma separa instrucciones. Aún no se necesitan objetos, funciones propias ni Vite.
- <a href="{{ '/typescript/leccion01/02-compilar-typescript-a-javascript/' | relative_url }}">Compilar TypeScript a JavaScript</a> — const nombre: string = &quot;Rally&quot; declara un valor de texto; npx tsc archivo.ts --target ES2022 --strict --noEmitOnError --outDir salida emite si no hay errores. node salida/archivo.js ejecuta el JS generado.
- <a href="{{ '/typescript/leccion01/03-configuracion-y-depuracion-inicial/' | relative_url }}">Configuración y depuración inicial</a> — npm run typecheck usa tsconfig.json; npm run compilar usa una configuración de emisión. En el laboratorio individual, --sourceMap genera .js.map. El inspector permite observar valores y avanzar por instrucciones.

## 02 · Variables y tipos de datos

- <a href="{{ '/typescript/leccion02/01-declarar-variables-let-y-const/' | relative_url }}">Declarar variables: let y const</a> — const titulo: string = ...; let stock: number = ...; stock = 4 cambia el valor. = asigna, no compara.
- <a href="{{ '/typescript/leccion02/02-tipos-primitivos-y-typeof/' | relative_url }}">Tipos primitivos y typeof</a> — string, number y boolean son tipos TS. typeof valor devuelve una cadena JS. Una anotación no cambia el valor.
- <a href="{{ '/typescript/leccion02/03-inferencia-any-unknown-y-conversiones/' | relative_url }}">Inferencia, any, unknown y conversiones</a> — let precio = 5 infiere number. const dato: unknown = ...; typeof inspecciona el valor. Number(texto) convierte; Number.isFinite(n) verifica que un número sea finito. Las guardas se desarrollan en 08.
- <a href="{{ '/typescript/leccion02/04-ambito-de-variables/' | relative_url }}">Ámbito de variables</a> — Las llaves delimitan un bloque; un identificador local deja de estar disponible fuera. La declaración debe preceder a su uso.

## 03 · Operadores y expresiones

- <a href="{{ '/typescript/leccion03/01-aritmetica-asignacion-y-precedencia/' | relative_url }}">Aritmética, asignación y precedencia</a> — + suma números o concatena cadenas; - resta; * multiplica; / divide; % resto; ** potencia. toFixed(d) devuelve texto con d decimales.
- <a href="{{ '/typescript/leccion03/02-comparacion-igualdad-y-logica/' | relative_url }}">Comparación, igualdad y lógica</a> — &lt;, &lt;=, &gt;, &gt;= comparan cantidades; !== comprueba desigualdad estricta. Boolean(valor) muestra la conversión lógica.
- <a href="{{ '/typescript/leccion03/03-operador-ternario-ausencia-y-cadenas/' | relative_url }}">Operador ternario, ausencia y cadenas</a> — condicion ? valor1 : valor2; valor ?? alternativo; .trim() elimina espacios extremos; .toLowerCase() produce minúsculas; .includes(texto) comprueba coincidencia.

## 04 · Estructuras de control

- <a href="{{ '/typescript/leccion04/01-if-else-if-y-else/' | relative_url }}">if, else if y else</a> — if (condicion) { ... } else if (...) { ... } else { ... }. Usa llaves aunque haya una única instrucción.
- <a href="{{ '/typescript/leccion04/02-switch-y-casos/' | relative_url }}">switch y casos</a> — switch (opcion) { case &quot;a&quot;: ...; break; default: ...; }. Útil para alternativas discretas.
- <a href="{{ '/typescript/leccion04/03-bucles-for-while-y-do-while/' | relative_url }}">Bucles for, while y do while</a> — for (let i=0; i&lt;3; i++) {...}. while (condicion) {...}. do {...} while (condicion). break sale; continue salta a la siguiente iteración.

## 05 · Funciones

- <a href="{{ '/typescript/leccion05/01-declaracion-parametros-y-retorno/' | relative_url }}">Declaración, parámetros y retorno</a> — function calcularPrecio(precio: number, cantidad: number): number { return precio * cantidad; }. Invoca con argumentos en orden.
- <a href="{{ '/typescript/leccion05/02-parametros-opcionales-y-predeterminados/' | relative_url }}">Parámetros opcionales y predeterminados</a> — function etiqueta(titulo: string, genero?: string): string; function total(precio: number, cantidad = 1): number.
- <a href="{{ '/typescript/leccion05/03-funciones-anonimas-flecha-y-callbacks/' | relative_url }}">Funciones anónimas, flecha y callbacks</a> — const doble = (n: number): number =&gt; n * 2; tipo de función (n: number) =&gt; number. Las llaves requieren return si se devuelve un valor.

## 06 · Arrays y colecciones

- <a href="{{ '/typescript/leccion06/01-arrays-indices-y-recorrido/' | relative_url }}">Arrays, índices y recorrido</a> — number[] o Array&lt;number&gt;. push agrega al final y devuelve longitud; pop extrae último; shift extrae primero; unshift inserta al inicio.
- <a href="{{ '/typescript/leccion06/02-modificar-buscar-y-comprobar/' | relative_url }}">Modificar, buscar y comprobar</a> — splice(inicio,cantidad,...nuevos); slice(inicio,finExcluido); find(callback); includes(valor); some(callback); every(callback).
- <a href="{{ '/typescript/leccion06/03-map-y-filter/' | relative_url }}">map y filter</a> — map((valor,indice) =&gt; resultado); filter(valor =&gt; condicion). Compara primero con un bucle for...of.
- <a href="{{ '/typescript/leccion06/04-sort-reduce-set-y-map/' | relative_url }}">sort, reduce, Set y Map</a> — [...lista].sort((a,b) =&gt; a-b); reduce((ac,p) =&gt; ac+p, 0); new Set(lista); new Map([[clave,valor]]); .get(clave).

## 07 · Objetos y contratos JSON

- <a href="{{ '/typescript/leccion07/01-objetos-propiedades-y-metodos/' | relative_url }}">Objetos, propiedades y métodos</a> — const juego = { titulo: &quot;Rally&quot;, precio: 5 }; juego.titulo; juego[&quot;precio&quot;]. Un método puede devolver un dato calculado.
- <a href="{{ '/typescript/leccion07/02-desestructuracion-y-spread/' | relative_url }}">Desestructuración y spread</a> — const { titulo, precio } = juego; const oferta = { ...juego, precio: 0 }; [...lista] copia el contenedor.
- <a href="{{ '/typescript/leccion07/03-identidad-mutabilidad-y-copias-profundas/' | relative_url }}">Identidad, mutabilidad y copias profundas</a> — === compara identidad de objetos; structuredClone(objeto). Para actualizar una rama, copia también el objeto anidado.
- <a href="{{ '/typescript/leccion07/04-objetos-anidados-y-contratos-de-datos/' | relative_url }}">Objetos anidados y contratos de datos</a> — Acceso mediante juego.estudio.nombre; array de reseñas con length; ?. y ?? para valores opcionales.

## 08 · Sistema de tipos de TypeScript

- <a href="{{ '/typescript/leccion08/01-interface-y-type/' | relative_url }}">interface y type</a> — interface Resenia { id: number; puntuacion: number }. function obtenerResenias(): Resenia[]; type Estado = &quot;activo&quot; | &quot;baja&quot;.
- <a href="{{ '/typescript/leccion08/02-opcionales-readonly-y-compatibilidad-estructural/' | relative_url }}">Opcionales, readonly y compatibilidad estructural</a> — interface Juego { readonly id:number; titulo:string; descripcion?:string }. ?. permite acceso seguro si existe; ?? aporta alternativa.
- <a href="{{ '/typescript/leccion08/03-uniones-intersecciones-literales-y-tuplas/' | relative_url }}">Uniones, intersecciones, literales y tuplas</a> — type Estado = &quot;carga&quot; | &quot;exito&quot;; type Ficha = Identidad &amp; Precio; type Par = [string,number]; switch sobre un discriminante.
- <a href="{{ '/typescript/leccion08/04-narrowing-unknown-y-guardas/' | relative_url }}">Narrowing, unknown y guardas</a> — function esJuego(x: unknown): x is Juego { ... }. Verifica objeto no nulo, campos y límites. No uses as para validar.
- <a href="{{ '/typescript/leccion08/05-afirmaciones-de-tipo-y-datos-sin-validar/' | relative_url }}">Afirmaciones de tipo y datos sin validar</a> — const dato: unknown; dato as Juego; function esJuego(x: unknown): x is Juego.
- <a href="{{ '/typescript/leccion08/06-metodos-http-y-estados-con-tipos-literales/' | relative_url }}">Métodos HTTP y estados con tipos literales</a> — type Metodo = &quot;GET&quot; | &quot;POST&quot; | &quot;PUT&quot; | &quot;PATCH&quot; | &quot;DELETE&quot;; estado.tipo discrimina la unión.

## 09 · Programación orientada a objetos

- <a href="{{ '/typescript/leccion09/01-clases-constructores-e-instancias/' | relative_url }}">Clases, constructores e instancias</a> — class Juego { constructor(public titulo: string, public precio: number) {} }. new Juego(...) crea la instancia; this refiere a la instancia al invocar su método.
- <a href="{{ '/typescript/leccion09/02-encapsulacion-getters-y-setters/' | relative_url }}">Encapsulación, getters y setters</a> — private, protected, public; get precio(): number; set precio(valor:number). throw new Error(...) informa valor inválido.
- <a href="{{ '/typescript/leccion09/03-herencia-interfaces-y-composicion/' | relative_url }}">Herencia, interfaces y composición</a> — abstract class ..., extends, super, implements. Si distintas implementaciones cumplen una interfaz, el consumidor no necesita conocer sus clases.

## 10 · Genéricos y transformación de tipos

- <a href="{{ '/typescript/leccion10/01-funciones-e-interfaces-genericas/' | relative_url }}">Funciones e interfaces genéricas</a> — function primero&lt;T&gt;(lista: T[]): T | undefined. interface Caja&lt;T&gt; { valor:T }. La inferencia suele evitar escribir el argumento explícito.
- <a href="{{ '/typescript/leccion10/02-restricciones-keyof-y-typeof/' | relative_url }}">Restricciones, keyof y typeof</a> — function leer&lt;T,K extends keyof T&gt;(objeto:T, clave:K):T[K]. type Juego = typeof muestra; no existe como constructor.
- <a href="{{ '/typescript/leccion10/03-partial-pick-omit-y-record/' | relative_url }}">Partial, Pick, Omit y Record</a> — type Alta = Omit&lt;Juego,&quot;id&quot;&gt;; type Cambio = Partial&lt;Pick&lt;Juego,&quot;precio&quot;&gt;&gt;; Record&lt;&quot;carga&quot;|&quot;error&quot;,string&gt;.
- <a href="{{ '/typescript/leccion10/04-genericos-paginacion-y-diccionarios/' | relative_url }}">Genéricos, paginación y diccionarios</a> — T extends { id: number }; interface Pagina&lt;T&gt;; { [clave: string]: string }; Record&lt;string, string&gt;.
- <a href="{{ '/typescript/leccion10/05-dto-de-creacion-actualizacion-y-resumen/' | relative_url }}">DTO de creación, actualización y resumen</a> — type CrearJuegoDto = Omit&lt;Juego, &quot;id&quot;&gt;; type CambiarJuegoDto = Partial&lt;CrearJuegoDto&gt;; type ResumenJuego = Pick&lt;Juego, &quot;id&quot; | &quot;titulo&quot;&gt;.

## 11 · Organización y calidad del código

- <a href="{{ '/typescript/leccion11/01-modulos-es-import-y-export/' | relative_url }}">Módulos ES: import y export</a> — export function ...; import { calcular } from &quot;./precio.js&quot;; con compilación ESM, usa extensión .js en el import TS para que el JS emitido funcione.
- <a href="{{ '/typescript/leccion11/02-excepciones-y-validacion/' | relative_url }}">Excepciones y validación</a> — try { ... } catch (error) { ... } finally { ... }; throw new Error(&quot;mensaje&quot;).
- <a href="{{ '/typescript/leccion11/03-codigo-limpio-jsdoc-y-responsabilidades/' | relative_url }}">Código limpio, JSDoc y responsabilidades</a> — /** ... @param ... @returns ... */ documenta una función. Usa nombres precisos, elimina duplicación, separa formato y cálculo.
- <a href="{{ '/typescript/leccion11/04-pruebas-unitarias-con-vitest/' | relative_url }}">Pruebas unitarias con Vitest</a> — import { describe,it,expect } from &quot;vitest&quot;; expect(actual).toBe(esperado); toEqual compara estructuras. npm test -- ruta ejecuta una prueba.

## 12 · TypeScript en el navegador

- <a href="{{ '/typescript/leccion12/01-html-css-vite-y-documento/' | relative_url }}">HTML, CSS, Vite y documento</a> — document.querySelector(selector): Element | null. textContent lee/escribe texto. Abre index.html mediante Vite, no file://.
- <a href="{{ '/typescript/leccion12/02-selectores-null-y-tipos-dom/' | relative_url }}">Selectores, null y tipos DOM</a> — document.getElementById(&quot;precio&quot;); querySelector(&quot;#precio&quot;); instanceof HTMLInputElement; value es texto.
- <a href="{{ '/typescript/leccion12/03-crear-nodos-y-renderizado-seguro/' | relative_url }}">Crear nodos y renderizado seguro</a> — document.createElement(&quot;li&quot;); nodo.textContent = valor; lista.replaceChildren(...nodos).

## 13 · Eventos e interacción

- <a href="{{ '/typescript/leccion13/01-eventos-callbacks-y-contador/' | relative_url }}">Eventos, callbacks y contador</a> — boton.addEventListener(&quot;click&quot;, callback); evento.preventDefault() cancela la acción predeterminada cuando se admite.
- <a href="{{ '/typescript/leccion13/02-propagacion-teclado-y-accesibilidad/' | relative_url }}">Propagación, teclado y accesibilidad</a> — event.target, event.currentTarget, event.stopPropagation(); keydown y click. Un role=status comunica cambios sin depender del color.
- <a href="{{ '/typescript/leccion13/03-estado-filtros-y-funcion-de-render/' | relative_url }}">Estado, filtros y función de render</a> — let filtro = &quot;&quot;; render(); input.addEventListener(&quot;input&quot;, ...); filter y map ya se conocen.

## 14 · Formularios y almacenamiento local

- <a href="{{ '/typescript/leccion14/01-formularios-y-formdata/' | relative_url }}">Formularios y FormData</a> — new FormData(form); datos.get(&quot;titulo&quot;); typeof valor === &quot;string&quot;; Number(valor); Number.isFinite.
- <a href="{{ '/typescript/leccion14/02-json-serializacion-y-deserializacion/' | relative_url }}">JSON, serialización y deserialización</a> — JSON.stringify(objeto); JSON.parse(texto): devuelve un valor que debe tratarse como unknown si la entrada no es de confianza.
- <a href="{{ '/typescript/leccion14/03-localstorage-y-crud-local/' | relative_url }}">localStorage y CRUD local</a> — localStorage.getItem(clave); setItem(clave, valor); removeItem(clave). Usa stringify/parse y una guarda para restaurar datos.

## 15 · Programación asíncrona

- <a href="{{ '/typescript/leccion15/01-sincrono-temporizadores-y-event-loop/' | relative_url }}">Síncrono, temporizadores y Event Loop</a> — setTimeout(callback, milisegundos): programa una tarea. clearTimeout cancela un temporizador pendiente. console.log permite observar el orden.
- <a href="{{ '/typescript/leccion15/02-promesas-then-catch-y-finally/' | relative_url }}">Promesas, then, catch y finally</a> — new Promise&lt;number&gt;((resolve,reject) =&gt; {...}); Promise.resolve(valor); .then(callback).catch(callback).finally(callback).
- <a href="{{ '/typescript/leccion15/03-async-await-y-excepciones/' | relative_url }}">async, await y excepciones</a> — async function cargar(): Promise&lt;number&gt; {...}; await promesa; top-level await es válido en módulos ES modernos (esta práctica compila como módulo).
- <a href="{{ '/typescript/leccion15/04-concurrencia-y-estado-asincrono/' | relative_url }}">Concurrencia y estado asíncrono</a> — Promise.all([p1,p2]); Promise.allSettled([...]); async/await con try/catch. Usa un discriminante para estados de vista.

## 16 · HTTP, validación y arquitectura del cliente

- <a href="{{ '/typescript/leccion16/01-arquitectura-cliente-servidor-y-contrato/' | relative_url }}">Arquitectura cliente-servidor y contrato</a> — Desde api: python pixel_play.py --db laboratorio.db --port 8000. /docs documenta el contrato y /openapi.json lo describe. GET /api/juegos?limite=1 lee una colección.
- <a href="{{ '/typescript/leccion16/02-fetch-respuesta-json-y-validacion/' | relative_url }}">Fetch, respuesta JSON y validación</a> — await fetch(url); if (!respuesta.ok) throw new Error(...); const dato: unknown = await respuesta.json(); Array.isArray y guardas.
- <a href="{{ '/typescript/leccion16/03-http-desde-navegador-y-cors/' | relative_url }}">HTTP desde navegador y CORS</a> — fetch desde Vite en localhost:5173 hacia API local :8000. Inspecciona Network, Origin y Access-Control-Allow-Origin. Una cabecera no simple puede provocar preflight.
- <a href="{{ '/typescript/leccion16/04-validar-contratos-json-con-zod/' | relative_url }}">Validar contratos JSON con Zod</a> — import { z } from &quot;zod&quot;; z.object; z.number().nonnegative(); z.infer; esquema.safeParse(valor).
- <a href="{{ '/typescript/leccion16/05-cliente-http-generico-con-validacion/' | relative_url }}">Cliente HTTP genérico con validación</a> — crearCliente(base, transporte); httpClient&lt;T&gt;(endpoint, decodificar, opciones); Headers; Response.ok.
- <a href="{{ '/typescript/leccion16/06-apierror-y-pruebas-de-errores-http/' | relative_url }}">ApiError y pruebas de errores HTTP</a> — error instanceof ApiError; respuesta.ok; respuesta.status === 204; sinContenido; Vitest rejects.

## 17 · CRUD y recursos relacionados

- <a href="{{ '/typescript/leccion17/01-get-parametros-y-busquedas/' | relative_url }}">GET, parámetros y búsquedas</a> — new URLSearchParams({ genero: &quot;Aventura&quot;, limite: &quot;2&quot; }); fetch(base + &quot;?&quot; + params); Response.ok.
- <a href="{{ '/typescript/leccion17/02-post-json-y-creacion-de-recursos/' | relative_url }}">POST, JSON y creación de recursos</a> — fetch(url, {method:&quot;POST&quot;, headers:{&quot;Content-Type&quot;:&quot;application/json&quot;}, body:JSON.stringify(datos)}). El laboratorio requiere --escritura y base separada.
- <a href="{{ '/typescript/leccion17/03-put-y-patch/' | relative_url }}">PUT y PATCH</a> — GET y POST ya se conocen. Para disponer de un id propio, crea primero un registro temporal; luego PUT o PATCH. Un campo omitido en PATCH conserva su valor.
- <a href="{{ '/typescript/leccion17/04-delete-204-y-resenas-relacionadas/' | relative_url }}">DELETE, 204 y reseñas relacionadas</a> — fetch(url,{method:&quot;DELETE&quot;}); GET y POST de reseñas en recurso anidado. Nunca borres registros que no hayas creado en esta práctica.
- <a href="{{ '/typescript/leccion17/05-crud-tipado-con-un-cliente-http-y-dto/' | relative_url }}">CRUD tipado con un cliente HTTP y DTO</a> — http(consulta(filtros), esquemaJuego.array().parse); JSON.stringify; Omit; Partial; ApiError.

## 18 · Arquitectura y entrega de PIXEL PLAY

- <a href="{{ '/typescript/leccion18/01-gateway-y-separacion-de-responsabilidades/' | relative_url }}">Gateway y separación de responsabilidades</a> — interface Gateway { listar(): Promise&lt;string[]&gt; }. La función recibe gateway; un doble simple permite probar sin red.
- <a href="{{ '/typescript/leccion18/02-pruebas-de-transporte-y-regresion/' | relative_url }}">Pruebas de transporte y regresión</a> — vi.fn crea un doble y registra invocaciones; expect(...).rejects.toThrow; resolves.toEqual. Las pruebas asíncronas se esperan con await.
- <a href="{{ '/typescript/leccion18/03-construccion-variables-de-entorno-y-entrega/' | relative_url }}">Construcción, variables de entorno y entrega</a> — import.meta.env.VITE_API_URL; npm run build; inspecciona dist. Reinicia dev o reconstruye tras cambiar variables.
