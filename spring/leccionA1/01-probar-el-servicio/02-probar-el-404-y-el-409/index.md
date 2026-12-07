---
layout: lesson
route: spring
lesson_id: leccionA1
lesson_number: "A1"
title: "Probar el 404 y el 409"
search_title: "Spring · Nivel A1.1.2 · Probar el 404 y el 409"
search_description: "assertThrows comprueba que una llamada lanza la excepción esperada; el contador del repositorio falso dice si se guardó algo."
permalink: /spring/leccionA1/01-probar-el-servicio/02-probar-el-404-y-el-409/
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

# Probar el 404 y el 409

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A1.1 · Probar el servicio</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Comprobar una excepción con `assertThrows`.
- Comprobar que no se ha guardado nada.
- Completar los TODO 1 a 3.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p><strong><code>assertThrows</code></strong> comprueba que una llamada lanza la excepción esperada; el contador del repositorio falso dice si se guardó algo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA1/A1-1-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA1/A1-1-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de JuegoServicioTest.java. En el centro, qué pasa en tres pasos: 1, Llamar: Dentro de una lambda; 2, Atrapar: assertThrows con la clase esperada; 3, Confirmar: Y que el repositorio no cambió. A la derecha, qué comprobar: Con los TODO hechos → Tests run: 5, Failures: 0, Errors: 0; Quita la regla del título en el servicio → Falla…. Debajo: probar un error es tan importante como probar el éxito." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de JuegoServicioTest.java. En el centro, qué pasa en tres pasos: 1, Llamar: Dentro de una lambda; 2, Atrapar: assertThrows con la clase esperada; 3, Confirmar: Y que el repositorio no cambió. A la derecha, qué comprobar: Con los TODO hechos → Tests run: 5, Failures: 0, Errors: 0; Quita la regla del título en el servicio → Falla…. Debajo: probar un error es tan importante como probar el éxito.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>assertThrows(RecursoNoEncontradoException.class, () -&gt; servicio.buscar(99))</code>: la lambda contiene la llamada que debe fallar.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Dentro de una lambda. <code>assertThrows</code> con la clase esperada. Y que el repositorio no cambió.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Con los TODO hechos: <code>Tests run: 5, Failures: 0, Errors: 0</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> probar un error es tan importante como probar el éxito.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/pruebas/JuegoServicioTest.java**

```java
@Test
    void buscarUnJuegoQueNoExisteLanza404() {
        assertThrows(RecursoNoEncontradoException.class, () -> servicio.buscar(99));
    }

    @Test
    void crearConUnTituloRepetidoLanza409YNoGuarda() {
        servicio.crear(juego("Órbita Cero"));
        assertThrows(ConflictoException.class, () -> servicio.crear(juego("órbita cero")));
        assertEquals(1, repositorio.getCreaciones());
    }

    @Test
    void actualizarConSuPropioTituloNoEsConflicto() {
        Juego creado = servicio.crear(juego("Rally Nebulosa"));
        Juego cambiado = servicio.actualizar(creado.getId(), juego("Rally Nebulosa"));
        assertEquals(creado.getId(), cambiado.getId());
    }

    @Test
    void eliminarUnJuegoQueNoExisteLanza404() {
        assertThrows(RecursoNoEncontradoException.class, () -> servicio.eliminar(42));
    }
}
```

Completa los TODO 1 a 3 y vuelve a ejecutar `JuegoServicioTest`.

### Línea a línea

1. `assertThrows(RecursoNoEncontradoException.class, () -> servicio.buscar(99))`: la lambda contiene la llamada que debe fallar.
2. `repositorio.getCreaciones()`: si vale 1, el segundo `create` no llegó a ejecutarse.
3. «órbita cero»: comprueba también que se ignoran las mayúsculas.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>assertThrows</code> con la llamada fuera de la lambda</strong><p>La excepción salta antes de que <code>assertThrows</code> pueda atraparla.</p><p><strong>Solución:</strong> Pon la llamada dentro de <code>() -&gt; …</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Comprobar solo la excepción</strong><p>El servicio podría guardar y después lanzar.</p><p><strong>Solución:</strong> Comprueba también el contador.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Con los TODO hechos

<details markdown="1">
<summary>Ver respuesta</summary>

`Tests run: 5, Failures: 0, Errors: 0`

</details>

**2.** Quita la regla del título en el servicio

<details markdown="1">
<summary>Ver respuesta</summary>

Falla `crearConUnTituloRepetidoLanza409YNoGuarda`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe la prueba del TODO 1.

<details markdown="1">
<summary>Ver solución</summary>

```java
assertThrows(RecursoNoEncontradoException.class, () -> servicio.buscar(99));
```

</details>

**B2.** ¿Qué comprueba `getCreaciones()`?

<details markdown="1">
<summary>Ver solución</summary>

Cuántas veces se ha llamado a `create`.

</details>

### Estándar

**E1.** Copia la salida de `mvn test -Dtest=JuegoServicioTest` con todo hecho.

<details markdown="1">
<summary>Ver solución</summary>

[INFO] Tests run: 5, Failures: 0, Errors: 0, Skipped: 0

</details>

### Reto (opcional)

Comprueba también el mensaje de la excepción: `assertThrows` devuelve la excepción y puedes mirar `getMessage()`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A1-1-2-1" data-grupo="spring-A1-1-2"><span>Sé usar <code>assertThrows</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-2-2" data-grupo="spring-A1-1-2"><span>Sé comprobar que no se guardó nada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-2-3" data-grupo="spring-A1-1-2"><span>He completado los TODO 1 a 3.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-2-4" data-grupo="spring-A1-1-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A1-1-2-5" data-grupo="spring-A1-1-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A1-1-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA1/01-probar-el-servicio/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA1/02-probar-con-spring/' | relative_url }}">A1.2 · Probar con Spring →</a>
</div>
