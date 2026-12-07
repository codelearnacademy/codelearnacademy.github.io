---
layout: lesson
route: spring
lesson_id: leccion01
lesson_number: "01"
title: "Inyección por constructor"
search_title: "Spring · Nivel 01.2.2 · Inyección por constructor"
search_description: "Con inyección por constructor, la clase declara lo que necesita y lo recibe desde fuera."
permalink: /spring/leccion01/02-interfaces-e-inyeccion-a-mano/02-inyeccion-por-constructor/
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

# Inyección por constructor

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 3</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">01.2 · Interfaces e inyección a mano</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Recibir el notificador por el constructor del catálogo.
- Mover la decisión del notificador a `AppPixelPlay`.
- Comprobar la práctica con el comprobador.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel 01.2.1 terminado.

<div class="cla-note"><strong>En una frase</strong><p>Con <strong>inyección por constructor</strong>, la clase declara lo que necesita y lo recibe desde fuera.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion01/01-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion01/01-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de CatalogoService.java (solución). En el centro, qué pasa en tres pasos: 1, Declarar lo que necesita: El constructor de CatalogoService pide un Notificador; 2, Recibirlo desde fuera: AppPixelPlay crea el NotificadorEmail y lo pasa al constructor; 3, Cambiar sin tocar el catálogo: Para usar SMS solo cambia la línea de AppPixelPlay que crea el notificador. A la derecha, la salida: private final Notificad…; public CatalogoService(…;     this.notificador = …; }; public void lanzar. Debajo: la clase dice qué necesita; otro decide cuál le da." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de CatalogoService.java (solución). En el centro, qué pasa en tres pasos: 1, Declarar lo que necesita: El constructor de CatalogoService pide un Notificador; 2, Recibirlo desde fuera: AppPixelPlay crea el NotificadorEmail y lo pasa al constructor; 3, Cambiar sin tocar el catálogo: Para usar SMS solo cambia la línea de AppPixelPlay que crea el notificador. A la derecha, la salida: private final Notificad…; public CatalogoService(…;     this.notificador = …; }; public void lanzar. Debajo: la clase dice qué necesita; otro decide cuál le da.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>private final Notificador notificador;</code>: el campo es de tipo interfaz: el catálogo no sabe qué clase concreta hay detrás.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El constructor de <code>CatalogoService</code> pide un <code>Notificador</code>. <code>AppPixelPlay</code> crea el <code>NotificadorEmail</code> y lo pasa al constructor. Para usar SMS solo cambia la línea de <code>AppPixelPlay</code> que crea el notificador.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Sale <code>private final Notificador notificador;</code>, <code>public CatalogoService(Notificador notificador) {   // el notificador llega desde fuera</code>….</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la clase dice qué necesita; otro decide cuál le da.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/CatalogoService.java (solución)**

```java
/** Catálogo de PIXEL PLAY: guarda los juegos y avisa a los suscriptores de cada lanzamiento. */
public class CatalogoService {
    private final List<Juego> juegos = new ArrayList<>();
    private final List<String> suscriptores = List.of("ana@pixelplay.es", "leo@pixelplay.es");
    private final Notificador notificador;

    public CatalogoService(Notificador notificador) {   // el notificador llega desde fuera
        this.notificador = notificador;
    }

    public void lanzar(Juego juego) {
        juegos.add(juego);
        for (String suscriptor : suscriptores) {
            notificador.enviar(suscriptor, "¡Ya puedes jugar a " + juego.getTitulo() + "!");
        }
    }

    public int totalJuegos() {
        return juegos.size();
    }
}
```

**src/AppPixelPlay.java**

```java
/** Punto de entrada: aquí se decide qué notificador usa el catálogo. */
public class AppPixelPlay {

    public static void main(String[] args) {
        Notificador notificador = new NotificadorEmail();   // para cambiar a SMS, solo se toca esta línea
        CatalogoService catalogo = new CatalogoService(notificador);
        catalogo.lanzar(new Juego("Órbita Cero", "Estrategia"));
        System.out.println("Juegos en el catálogo: " + catalogo.totalJuegos());
    }
}
```

Aplica los cambios y comprueba:

```sh
java comprobar/ComprobarInyeccion.java
javac -d out src/*.java && java -cp out AppPixelPlay
```

**Resultado esperado**

```text
private final Notificador notificador;

public CatalogoService(Notificador notificador) {   // el notificador llega desde fuera
    this.notificador = notificador;
}

public void lanzar
```

### Línea a línea

1. `private final Notificador notificador;`: el campo es de tipo interfaz: el catálogo no sabe qué clase concreta hay detrás.
2. `public CatalogoService(Notificador notificador)`: el constructor declara la dependencia: sin notificador no hay catálogo.
3. `new CatalogoService(notificador)`: la clase principal elige el notificador y lo pasa: es quien decide.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>constructor CatalogoService in class CatalogoService cannot be applied to given types</code></pre><p><code>AppPixelPlay</code> sigue llamando a <code>new CatalogoService()</code> sin argumentos.</p><p><strong>Solución:</strong> Pásale el notificador: <code>new CatalogoService(new NotificadorEmail())</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>variable notificador might not have been initialized</code></pre><p>El campo es <code>final</code> y el constructor no lo asigna.</p><p><strong>Solución:</strong> Escribe <code>this.notificador = notificador;</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Comprobador con el proyecto de inicio

<details markdown="1">
<summary>Ver respuesta</summary>

`PRUEBAS SUPERADAS: 0 / 6`, cada fallo con su pista

</details>

**2.** Comprobador con los cambios hechos

<details markdown="1">
<summary>Ver respuesta</summary>

`PRUEBAS SUPERADAS: 6 / 6`

</details>

**3.** Ejecutar el programa

<details markdown="1">
<summary>Ver respuesta</summary>

La misma salida que al principio: el comportamiento no cambia

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el constructor de `CatalogoService`.

<details markdown="1">
<summary>Ver solución</summary>

```java
public CatalogoService(Notificador notificador) {
    this.notificador = notificador;
}
```

</details>

**B2.** ¿Qué línea de `AppPixelPlay` cambiarías para usar SMS?

<details markdown="1">
<summary>Ver solución</summary>

La que crea el notificador: `Notificador notificador = new NotificadorSms();`

</details>

### Estándar

**E1.** Copia la última línea del comprobador cuando esté todo bien.

<details markdown="1">
<summary>Ver solución</summary>

PRUEBAS SUPERADAS: 6 / 6

</details>

### Reto (opcional)

Haz que los suscriptores también lleguen por el constructor (`List<String> suscriptores`). ¿Qué cambia en `AppPixelPlay`?

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-01-2-2-1" data-grupo="spring-01-2-2"><span>Sé escribir la inyección por constructor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-2-2" data-grupo="spring-01-2-2"><span>Sé quién decide ahora el notificador.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-2-3" data-grupo="spring-01-2-2"><span>El comprobador me da 6 / 6.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-2-4" data-grupo="spring-01-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-01-2-2-5" data-grupo="spring-01-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-01-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion01/02-interfaces-e-inyeccion-a-mano/03-probar-con-un-notificador-falso/' | relative_url }}">01.2.3 · Probar con un notificador falso →</a>
</div>
