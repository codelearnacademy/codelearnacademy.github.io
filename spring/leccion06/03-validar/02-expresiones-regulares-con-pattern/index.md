---
layout: lesson
route: spring
lesson_id: leccion06
lesson_number: "06"
title: "Expresiones regulares con `@Pattern`"
search_title: "Spring · Nivel 06.3.2 · Expresiones regulares con `@Pattern`"
search_description: "@Pattern comprueba que un texto tiene una forma concreta, descrita con una expresión regular."
permalink: /spring/leccion06/03-validar/02-expresiones-regulares-con-pattern/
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

# Expresiones regulares con `@Pattern`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 4</span><span class="cla-badge">35 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">06.3 · Validar</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer una expresión regular paso a paso.
- Validar el género con `@Pattern`.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>@Pattern</code></strong> comprueba que un texto tiene una forma concreta, descrita con una <strong>expresión regular</strong>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion06/06-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion06/06-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de La expresión del género. En el centro, qué pasa en tres pasos: 1, Anclar: ^…$: todo el texto; 2, Clases: [A-Z]: uno de la lista; 3, Repetir: + una o más; * cero o más. A la derecha, qué comprobar: &quot;genero&quot;:&quot;Puzle&quot; → 201; &quot;genero&quot;:&quot;puzle&quot; → 400; &quot;genero&quot;:&quot;Rol de acción&quot; → 201. Debajo: @Pattern describe la forma; lo demás, fuera." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de La expresión del género. En el centro, qué pasa en tres pasos: 1, Anclar: ^…$: todo el texto; 2, Clases: [A-Z]: uno de la lista; 3, Repetir: + una o más; * cero o más. A la derecha, qué comprobar: &quot;genero&quot;:&quot;Puzle&quot; → 201; &quot;genero&quot;:&quot;puzle&quot; → 400; &quot;genero&quot;:&quot;Rol de acción&quot; → 201. Debajo: @Pattern describe la forma; lo demás, fuera.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>^</code> y <code>$</code>: obligan a que todo el texto cumpla, de principio a fin.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>^…$</code>: todo el texto. <code>[A-Z]</code>: uno de la lista. <code>+</code> una o más; <code>*</code> cero o más.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>"genero":"Puzle"</code>: <code>201</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> <code>@Pattern</code> describe la forma; lo demás, fuera.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**La expresión del género, por partes**

```text
^                 empieza aquí
[A-ZÁÉÍÓÚÑ]       una mayúscula (con tilde o Ñ)
[a-záéíóúñü]+     una o más minúsculas
( [a-záéíóúñü]+)* cero o más palabras: un espacio
                  y una o más minúsculas
$                 termina aquí

Puzle            ✔     puzle           ✘
Rol de acción    ✔     Rol  de acción  ✘ (dos espacios)
Carreras 2       ✘ (número)
```

**src/main/java/aula/juegos/dto/JuegoRequest.java**

```java
@NotBlank
@Pattern(regexp = "^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$",
         message = "debe empezar por mayúscula y llevar solo letras y espacios sueltos")
@Size(max = 30) String genero,
```

Completa el TODO 4 y prueba los cinco géneros de la tabla con curl o con el comprobador.

### Línea a línea

1. `^` y `$`: obligan a que todo el texto cumpla, de principio a fin.
2. `[A-ZÁÉÍÓÚÑ]`: un carácter de la lista: una mayúscula.
3. `+` y `*`: `+` una o más veces; `*` cero o más.
4. `message = …`: el texto que se devuelve si no cumple.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: En Java, <code>\d</code> da error de compilación</strong><p>La barra se escapa en un String.</p><p><strong>Solución:</strong> Escribe <code>\\d</code> en la anotación.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: La expresión acepta textos que no debería</strong><p>Faltan <code>^</code> y <code>$</code>.</p><p><strong>Solución:</strong> Ánclala al principio y al final.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `"genero":"Puzle"`

<details markdown="1">
<summary>Ver respuesta</summary>

`201`

</details>

**2.** `"genero":"puzle"`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

**3.** `"genero":"Rol de acción"`

<details markdown="1">
<summary>Ver respuesta</summary>

`201`

</details>

**4.** `"genero":"Carreras 2"`

<details markdown="1">
<summary>Ver respuesta</summary>

`400`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe una expresión para códigos como `PX-1234`.

<details markdown="1">
<summary>Ver solución</summary>

^PX-[0-9]{4}$

</details>

**B2.** ¿Qué significa `+`?

<details markdown="1">
<summary>Ver solución</summary>

Una o más veces lo anterior.

</details>

### Estándar

**E1.** ¿Cumple `Ñandú` la expresión del género?

<details markdown="1">
<summary>Ver solución</summary>

Sí: Ñ es mayúscula de la lista y «andú» son minúsculas de la lista.

</details>

### Reto (opcional)

Valida la desarrolladora: letras, números y espacios, empezando por mayúscula o número. Escribe la expresión y pruébala.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-06-3-2-1" data-grupo="spring-06-3-2"><span>Sé leer una expresión regular.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-2-2" data-grupo="spring-06-3-2"><span>Sé usar <code>@Pattern</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-2-3" data-grupo="spring-06-3-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-2-4" data-grupo="spring-06-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-06-3-2-5" data-grupo="spring-06-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-06-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion06/03-validar/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion06/03-validar/03-validar-ruta-y-consulta/' | relative_url }}">06.3.3 · <code>@Positive</code>, <code>@Min</code> y <code>@Max</code> en ruta y consulta →</a>
</div>
