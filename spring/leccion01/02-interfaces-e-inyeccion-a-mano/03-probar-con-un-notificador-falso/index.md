---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Probar con un notificador falso"
search_title: "Spring · Nivel 01.2.3 · Probar con un notificador falso"
search_description: "Con la inyección puedes pasar un doble de prueba: un notificador falso que guarda lo que recibe."
permalink: /spring/leccion01/02-interfaces-e-inyeccion-a-mano/03-probar-con-un-notificador-falso/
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

# Probar con un notificador falso

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.2 · Interfaces e inyección a mano</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Crear un notificador falso que guarda los mensajes.
- Probar el catálogo sin enviar nada.
- Explicar por qué la inyección facilita las pruebas.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 01.2.2 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con la inyección puedes pasar un <strong>doble de prueba</strong>: un notificador falso que guarda lo que recibe.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-2-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-2-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de NotificadorDePrueba.java. En el centro, qué pasa en tres pasos: 1, Un falso con el mismo contrato: NotificadorDePrueba implementa Notificador; 2, Guarda en vez de enviar: Cada mensaje va a una lista que después se puede leer; 3, Se pasa por el constructor: new CatalogoService(falso): el catálogo no nota la diferencia. A la derecha, la salida: Mensajes recibidos: 2; ana@pixelplay.es -&gt; ¡Ya puedes jugar a Órbita Cero!; leo@pixelplay.es -&gt; ¡Ya puedes jugar a Órbita Cero!. Debajo: la inyección permite cambiar un colaborador real por uno falso para probar." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de NotificadorDePrueba.java. En el centro, qué pasa en tres pasos: 1, Un falso con el mismo contrato: NotificadorDePrueba implementa Notificador; 2, Guarda en vez de enviar: Cada mensaje va a una lista que después se puede leer; 3, Se pasa por el constructor: new CatalogoService(falso): el catálogo no nota la diferencia. A la derecha, la salida: Mensajes recibidos: 2; ana@pixelplay.es -&gt; ¡Ya puedes jugar a Órbita Cero!; leo@pixelplay.es -&gt; ¡Ya puedes jugar a Órbita Cero!. Debajo: la inyección permite cambiar un colaborador real por uno falso para probar.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>implements Notificador</code>: el falso cumple el mismo contrato, así que el catálogo lo acepta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>NotificadorDePrueba</code> implementa <code>Notificador</code>. Cada mensaje va a una lista que después se puede leer. <code>new CatalogoService(falso)</code>: el catálogo no nota la diferencia.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>Mensajes recibidos: 2</code>, <code>ana@pixelplay.es -&gt; ¡Ya puedes jugar a Órbita Cero!</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la inyección permite cambiar un colaborador real por uno falso para probar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/NotificadorDePrueba.java**

```java
/** Notificador falso para probar: no envía nada, guarda los mensajes en una lista. */
public class NotificadorDePrueba implements Notificador {
    private final List<String> mensajes = new ArrayList<>();

    @Override
    public void enviar(String destinatario, String mensaje) {
        mensajes.add(destinatario + " -> " + mensaje);
    }

    public List<String> getMensajes() {
        return List.copyOf(mensajes);
    }
}
```

**src/PruebaCatalogo.java**

```java
/** Prueba el catálogo sin enviar nada: le pasa un notificador falso y mira qué recibió. */
public class PruebaCatalogo {

    public static void main(String[] args) {
        NotificadorDePrueba falso = new NotificadorDePrueba();
        CatalogoService catalogo = new CatalogoService(falso);
        catalogo.lanzar(new Juego("Órbita Cero", "Estrategia"));
        System.out.println("Mensajes recibidos: " + falso.getMensajes().size());
        falso.getMensajes().forEach(System.out::println);
    }
}
```

Compila y ejecuta la prueba:

```sh
javac -d out src/*.java
java -cp out PruebaCatalogo
```

**Resultado esperado**

```text
Mensajes recibidos: 2
ana@pixelplay.es -> ¡Ya puedes jugar a Órbita Cero!
leo@pixelplay.es -> ¡Ya puedes jugar a Órbita Cero!
```

### Línea a línea

1. `implements Notificador`: el falso cumple el mismo contrato, así que el catálogo lo acepta.
2. `mensajes.add(...)`: en lugar de enviar, guarda el mensaje para comprobarlo después.
3. `List.copyOf(mensajes)`: devuelve una copia: nadie puede cambiar la lista desde fuera.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>cannot find symbol: class NotificadorDePrueba</code></pre><p>No has creado el archivo o tiene otro nombre.</p><p><strong>Solución:</strong> El archivo se llama igual que la clase.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>UnsupportedOperationException</code> al añadir un mensaje</strong><p>Has usado <code>List.of()</code> para la lista interna.</p><p><strong>Solución:</strong> La lista interna es <code>new ArrayList&lt;&gt;()</code>; la copia, solo al devolverla.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `java -cp out PruebaCatalogo`

<details markdown="1">
<summary>Ver respuesta</summary>

`Mensajes recibidos: 2` y las dos líneas `… -> ¡Ya puedes jugar a Órbita Cero!`

</details>

**2.** ¿Aparece alguna línea `[EMAIL]`?

<details markdown="1">
<summary>Ver respuesta</summary>

No: el falso no envía nada

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué hace `enviar` en el notificador falso?

<details markdown="1">
<summary>Ver solución</summary>

Añade `destinatario -> mensaje` a una lista en lugar de enviarlo.

</details>

**B2.** ¿Por qué el catálogo acepta el notificador falso?

<details markdown="1">
<summary>Ver solución</summary>

Porque implementa `Notificador`, que es el tipo que pide el constructor.

</details>

### Estándar

**E1.** Copia la salida de `PruebaCatalogo`.

<details markdown="1">
<summary>Ver solución</summary>

```text
Mensajes recibidos: 2
ana@pixelplay.es -> ¡Ya puedes jugar a Órbita Cero!
leo@pixelplay.es -> ¡Ya puedes jugar a Órbita Cero!
```

</details>

### Reto (opcional)

Con el diseño de la sublección 01.1 (catálogo acoplado), ¿podrías probarlo sin que salieran los `[EMAIL]`? Explica por qué.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-2-3-1" data-grupo="spring-01-2-3"><span>Sé crear un doble de prueba.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-3-2" data-grupo="spring-01-2-3"><span>Sé probar el catálogo sin enviar nada.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-3-3" data-grupo="spring-01-2-3"><span>Sé por qué la inyección facilita las pruebas.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-3-4" data-grupo="spring-01-2-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-3-5" data-grupo="spring-01-2-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-2-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/03-ioc-di-y-dip/' | relative_url }}">01.3 · IoC, DI y DIP →</a>
</div>
