---
layout: lesson
route: spring
lesson_id: leccion09
lesson_number: "09"
title: "Comparar los seis almacenamientos"
search_title: "Spring · Nivel 09.5.2 · Comparar los seis almacenamientos"
search_description: "Los seis almacenamientos cumplen el mismo contrato HTTP; se eligen por lo que garantizan, no por la API."
permalink: /spring/leccion09/05-comparar-y-elegir/02-comparar-los-seis-almacenamientos/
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

# Comparar los seis almacenamientos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">40 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">09.5 · Comparar y elegir</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Ejecutar los seis comprobadores y explicar sus diferencias.
- Probar las reseñas de un juego (solo perfil `jpa`).
- Elegir un almacenamiento para un caso y justificarlo.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** los sublecciones 09.2 a 09.4 terminados.

<div class="cla-note"><strong>En una frase</strong><p>Los seis almacenamientos cumplen el <strong>mismo contrato HTTP</strong>; se eligen por lo que garantizan, no por la API.</p></div>

<div class="cla-note"><strong>Ya lo conoces</strong><p>Es la misma reflexión que en la lección 29 de la ruta de ficheros, al comparar los tres repositorios de <code>Producto</code>, ahora con bases de datos.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion09/09-5-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion09/09-5-2.svg' | relative_url }}" alt="Tabla con seis columnas: memoria, CSV, JSON, XML, JDBC y JPA. Sobrevive al reinicio: no en memoria, sí en el resto. Quién pone el id: un contador en memoria, máximo más uno en los ficheros y SQLite en JDBC y JPA. Reutiliza ids borrados: sí en los ficheros. Desarrolladora sin repetir y reseñas: solo en JPA. Escribes el SQL: sí en JDBC, no en JPA. El contrato HTTP es el mismo en las seis." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tabla con seis columnas: memoria, CSV, JSON, XML, JDBC y JPA. Sobrevive al reinicio: no en memoria, sí en el resto. Quién pone el id: un contador en memoria, máximo más uno en los ficheros y SQLite en JDBC y JPA. Reutiliza ids borrados: sí en los ficheros. Desarrolladora sin repetir y reseñas: solo en JPA. Escribes el SQL: sí en JDBC, no en JPA. El contrato HTTP es el mismo en las seis.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>Mismo contrato, distintas garantías</strong><p>Los seis responden igual a <code>/api/juegos</code>, pero no guardan igual: unos pierden datos, otros reutilizan ids.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Las relaciones piden tablas</strong><p>Las reseñas necesitan saber a qué juego pertenecen: por eso solo existen con JPA.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Elegir es responder preguntas</strong><p>¿Debe sobrevivir al reinicio? ¿Hay relaciones? ¿Quiero escribir el SQL?</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la API no cambia; lo que eliges es qué garantías da el almacenamiento.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**Los seis perfiles**

```text
              memoria  CSV   JSON  XML   JDBC     JPA
Sobrevive      no       sí    sí    sí    sí       sí
Pone el id     contador mayor+1 (ficheros)  SQLite   SQLite
Reutiliza ids  no       sí    sí    sí    no       no
Relaciones     no       no    no    no    no       sí
Escribes SQL   no       no    no    no    sí       no
Contrato HTTP  el mismo en los seis
```

Ejecuta todos los comprobadores y prueba las reseñas con el perfil `jpa`:

```sh
mvn test
mvn spring-boot:run -Dspring-boot.run.profiles=jpa
./peticiones.sh 8 1
```

### Línea a línea

1. Sobrevive al reinicio: memoria lo pierde todo; el resto, no.
2. Quién pone el id: un contador, el fichero (mayor + 1) o SQLite.
3. Relaciones: solo JPA tiene tablas relacionadas: reseñas y desarrolladoras sin repetir.
4. Contrato HTTP: el cliente no nota la diferencia.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>mvn test</code> falla solo en <code>ComprobarXml</code></strong><p>Un hueco del nivel 09.2.3 está sin terminar.</p><p><strong>Solución:</strong> Lee la pista del <code>[FALLO]</code> y vuelve a ese nivel.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Una reseña sobre el juego 99 responde <code>500</code></strong><p>El servicio no comprueba que el juego exista.</p><p><strong>Solución:</strong> <code>exigirJuego</code> debe lanzar <code>RecursoNoEncontradoException</code> (<code>404</code>).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `mvn test`

<details markdown="1">
<summary>Ver respuesta</summary>

Seis bloques «COMPROBADOR LECCIÓN 09» y `BUILD SUCCESS`

</details>

**2.** Perfil `jpa`: `./peticiones.sh 8 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`200` con la reseña de «Ana»

</details>

**3.** Perfil `jpa`: `./peticiones.sh 10 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`: la puntuación 9 no está entre 1 y 5

</details>

**4.** Perfil `jpa`: `./peticiones.sh 13 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`400` con `"campo":"autor"`: «Marta Pérez» no cumple el patrón del gamertag

</details>

**5.** Perfil `csv`: `./peticiones.sh 8 1`

<details markdown="1">
<summary>Ver respuesta</summary>

`404`: con este perfil no existe la ruta de reseñas

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Una app de clase guarda la lista de juegos favoritos de cada alumno solo mientras está abierta. ¿Qué perfil basta?

<details markdown="1">
<summary>Ver solución</summary>

`memoria`: no hace falta que sobreviva al reinicio.

</details>

**B2.** Hay que enviar el catálogo a otra empresa que solo abre hojas de cálculo. ¿Qué perfil usarías?

<details markdown="1">
<summary>Ver solución</summary>

`csv`: se abre directamente con una hoja de cálculo.

</details>

**B3.** La plataforma necesita reseñas y no repetir las desarrolladoras. ¿Qué perfil?

<details markdown="1">
<summary>Ver solución</summary>

`jpa`: es el único con tablas relacionadas.

</details>

### Estándar

**E1.** Ejecuta `mvn test` y anota cuántas comprobaciones supera cada almacenamiento.

<details markdown="1">
<summary>Ver solución</summary>

memoria 11 · CSV 11 · JSON 11 · XML 11 · JDBC 11 · JPA 16

</details>

### Reto (opcional)

Escribe en el README tu recomendación para la plataforma (un párrafo): qué almacenamiento usarías en clase, cuál en producción y por qué.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-09-5-2-1" data-grupo="spring-09-5-2"><span>He ejecutado los seis comprobadores.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-2-2" data-grupo="spring-09-5-2"><span>He probado las reseñas con el perfil <code>jpa</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-2-3" data-grupo="spring-09-5-2"><span>Sé elegir un almacenamiento y justificarlo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-2-4" data-grupo="spring-09-5-2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-09-5-2-5" data-grupo="spring-09-5-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-09-5-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion09/05-comparar-y-elegir/03-elegir-y-justificar/' | relative_url }}">09.5.3 · Elegir y justificar →</a>
</div>
