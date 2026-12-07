---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "Comparar el contrato con lo real"
search_title: "Spring · Nivel 08.2.3 · Comparar el contrato con lo real"
search_description: "Un contrato solo sirve si dice la verdad: cada código documentado tiene que poder provocarse y cada código real tiene que estar documentado."
permalink: /spring/leccion08/02-detallar-el-contrato/03-comparar-con-lo-real/
lessons:
  - id: que-vas-a-conseguir
    title: "Qué vas a conseguir"
  - id: punto-de-partida
    title: "Punto de partida"
  - id: mapa-visual
    title: "Mapa visual"
  - id: ejemplo-guiado
    title: "Ejemplo guiado"
  - id: comprobacion-y-errores-habituales
    title: "Comprobación y errores habituales"
  - id: ejercicios-propuestos
    title: "Ejercicios propuestos"
  - id: que-debes-recordar
    title: "Qué debes recordar"
---

# Comparar el contrato con lo real

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.2 · Detallar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Lanzar cada respuesta documentada.
- Encontrar diferencias entre contrato y API.
- Completar el comprobador.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Un contrato solo sirve si <strong>dice la verdad</strong>: cada código documentado tiene que poder provocarse y cada código real tiene que estar documentado.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de Tabla de comprobación. En el centro, qué pasa en tres pasos: 1, Documentado: Lo que dice el contrato; 2, Real: Lo que responde la API; 3, Coincidir: Cada diferencia se corrige. A la derecha, qué comprobar: Comprobador completo → === COMPROBADOR LECCIÓN 08 · Contrato…; ¿Está documentado el 415 del POST? → No. Debajo: un contrato que miente es peor que no tenerlo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de Tabla de comprobación. En el centro, qué pasa en tres pasos: 1, Documentado: Lo que dice el contrato; 2, Real: Lo que responde la API; 3, Coincidir: Cada diferencia se corrige. A la derecha, qué comprobar: Comprobador completo → === COMPROBADOR LECCIÓN 08 · Contrato…; ¿Está documentado el 415 del POST? → No. Debajo: un contrato que miente es peor que no tenerlo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Columna «Provocado con»: la petición que produce ese código.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Lo que dice el contrato. Lo que responde la API. Cada diferencia se corrige.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Comprobador completo: === COMPROBADOR LECCIÓN 08 · Contrato OpenAPI ===
[ OK ]   GET /v3/api-docs responde 200 con el título de PIXEL PLAY
[ OK ]   Las operaciones están agrupadas en la etiqueta «Juegos» (TODO 1)
[ OK ]   El POST tiene el resumen «Crea un juego» (TODO 2)
[ OK ]   El POST documenta las respuestas 201, 400 y 409 (TODO 2)
[ OK ]   GET /api/juegos/{id} documenta el 404 (TODO 3)
[ OK ]   El esquema JuegoRequest trae el ejemplo «Torre de Cristal» en titulo (TODO 4)
[ OK ]   El contrato recoge las restricciones del record (titulo con maxLength 80)
[ OK ]   Swagger UI responde en /swagger-ui/index.html
PRUEBAS SUPERADAS: 8 / 8.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> un contrato que miente es peor que no tenerlo.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Tabla de comprobación**

```text
Operación         Documentado   Provocado con              ¿Coincide?
POST /api/juegos  201           juego-nuevo.json           
POST /api/juegos  400           juego-invalido.json        
POST /api/juegos  409           juego-repetido.json        
GET  /{id}        404           GET /api/juegos/99         
POST /api/juegos  415           Content-Type: text/plain   ¿documentado?
```

Rellena la tabla con Swagger UI y el comprobador:

```sh
mvn test -Dtest=ComprobarLeccion08
```

### Línea a línea

1. Columna «Provocado con»: la petición que produce ese código.
2. 415: la API lo devuelve, pero ¿está en el contrato?
3. Diferencia: o se documenta, o se cambia la API: nunca se deja así.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Fiarse del contrato sin probarlo</strong><p>Las anotaciones se escriben a mano y pueden equivocarse.</p><p><strong>Solución:</strong> Provoca cada código.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Documentar todos los códigos HTTP «por si acaso»</strong><p>El contrato pierde valor.</p><p><strong>Solución:</strong> Solo los que pasan.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN 08 · Contrato OpenAPI ===
[ OK ]   GET /v3/api-docs responde 200 con el título de PIXEL PLAY
[ OK ]   Las operaciones están agrupadas en la etiqueta «Juegos» (TODO 1)
[ OK ]   El POST tiene el resumen «Crea un juego» (TODO 2)
[ OK ]   El POST documenta las respuestas 201, 400 y 409 (TODO 2)
[ OK ]   GET /api/juegos/{id} documenta el 404 (TODO 3)
[ OK ]   El esquema JuegoRequest trae el ejemplo «Torre de Cristal» en titulo (TODO 4)
[ OK ]   El contrato recoge las restricciones del record (titulo con maxLength 80)
[ OK ]   Swagger UI responde en /swagger-ui/index.html
PRUEBAS SUPERADAS: 8 / 8

</details>

**2.** ¿Está documentado el 415 del POST?

<details markdown="1">
<summary>Ver respuesta</summary>

No: es una diferencia que puedes documentar

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué petición provoca el 409?

<details markdown="1">
<summary>Ver solución</summary>

El POST de `juego-repetido.json`.

</details>

**B2.** ¿Qué haces si un código real no está documentado?

<details markdown="1">
<summary>Ver solución</summary>

Lo documento (o cambio la API).

</details>

### Estándar

**E1.** Copia la salida del comprobador.

<details markdown="1">
<summary>Ver solución</summary>

```text
=== COMPROBADOR LECCIÓN 08 · Contrato OpenAPI ===
[ OK ]   GET /v3/api-docs responde 200 con el título de PIXEL PLAY
[ OK ]   Las operaciones están agrupadas en la etiqueta «Juegos» (TODO 1)
[ OK ]   El POST tiene el resumen «Crea un juego» (TODO 2)
[ OK ]   El POST documenta las respuestas 201, 400 y 409 (TODO 2)
[ OK ]   GET /api/juegos/{id} documenta el 404 (TODO 3)
[ OK ]   El esquema JuegoRequest trae el ejemplo «Torre de Cristal» en titulo (TODO 4)
[ OK ]   El contrato recoge las restricciones del record (titulo con maxLength 80)
[ OK ]   Swagger UI responde en /swagger-ui/index.html
PRUEBAS SUPERADAS: 8 / 8
```

</details>

### Reto (opcional)

Documenta el 415 del POST y vuelve a revisar la tabla.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-2-3-1" data-grupo="spring-08-2-3"><span>He provocado cada código documentado.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-3-2" data-grupo="spring-08-2-3"><span>He encontrado una diferencia.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-3-3" data-grupo="spring-08-2-3"><span>El comprobador da 8 / 8.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-3-4" data-grupo="spring-08-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-2-3-5" data-grupo="spring-08-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/02-detallar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/' | relative_url }}">08.3 · Probar el contrato →</a>
</div>
