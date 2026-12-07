---
layout: lesson
route: spring
lesson_id: leccion05
lesson_number: "05"
title: "El controlador delega en el servicio"
search_title: "Spring · Nivel 05.1.3 · El controlador delega en el servicio"
search_description: "El controlador no decide: traduce la petición, llama al servicio y devuelve lo que este le da."
permalink: /spring/leccion05/01-el-controlador/03-el-controlador-delega-en-el-servicio/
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

# El controlador delega en el servicio

<div class="cla-badges"><span class="cla-badge">Nivel 3 de 3</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">05.1 · El controlador</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Recibir el servicio por el constructor.
- Llamar al servicio desde `listar()`.
- Explicar por qué no hay reglas en el controlador.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>El controlador <strong>no decide</strong>: traduce la petición, llama al <strong>servicio</strong> y devuelve lo que este le da.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion05/05-1-3.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion05/05-1-3.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de El camino de una petición. En el centro, qué pasa en tres pasos: 1, Traducir: El controlador lee la petición; 2, Decidir: El servicio aplica las reglas; 3, Guardar: El repositorio tiene los datos. A la derecha, qué comprobar: curl http://localhost:8080/api/juegos →…; Comprobador con los TODO 1. Debajo: cada capa, una responsabilidad." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de El camino de una petición. En el centro, qué pasa en tres pasos: 1, Traducir: El controlador lee la petición; 2, Decidir: El servicio aplica las reglas; 3, Guardar: El repositorio tiene los datos. A la derecha, qué comprobar: curl http://localhost:8080/api/juegos →…; Comprobador con los TODO 1. Debajo: cada capa, una responsabilidad.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>JuegoController(JuegoServicio servicio)</code>: inyección por constructor, como en la lección 02.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El controlador lee la petición. El servicio aplica las reglas. El repositorio tiene los datos.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>curl http://localhost:8080/api/juegos</code>: [{"id":1,"titulo":"Rally Nebulosa","genero":"Carreras","precio":14.99,"desarrolladora":"Estudio Píxel"},
 {"id":2,"titulo":"Castillo de Bits","genero":"Aventura","precio":9.99,"desarrolladora":"Lumen Games"},
 {"id":3,"titulo":"Órbita Cero","genero":"Estrategia","precio":19.99,"desarrolladora":"Estudio Píxel"}].</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> cada capa, una responsabilidad.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**El camino de una petición**

```text
Petición  GET /api/juegos/2
   │
   ▼
JuegoController      traduce HTTP: lee el 2 de la URL
   │  servicio.buscar(2)
   ▼
JuegoServicio        regla: si no existe → RecursoNoEncontradoException
   │  repositorio.findById(2)
   ▼
JuegoMemoriaRepository   guarda los juegos (en memoria)
   │
   ▼
Respuesta 200 + JSON del juego   (o 404)
```

**src/main/java/aula/juegos/servicio/JuegoServicio.java**

```java
@Service
public class JuegoServicio {
    private final IJuegoRepository repositorio;

    public JuegoServicio(IJuegoRepository repositorio) {
        this.repositorio = repositorio;
    }

    /** Todos los juegos o, si llega un género, solo los de ese género (sin distinguir mayúsculas). */
    public List<Juego> listar(String genero) {
        if (genero == null || genero.isBlank()) {
            return repositorio.findAll();
        }
        return repositorio.findAll().stream()
                .filter(juego -> juego.getGenero().equalsIgnoreCase(genero.strip()))
                .toList();
    }

    public Juego buscar(long id) {
        return repositorio.findById(id).orElseThrow(() -> noEncontrado(id));
    }

    private RecursoNoEncontradoException noEncontrado(long id) {
        return new RecursoNoEncontradoException("No existe ningún juego con id " + id + ".");
    }
}
```

Completa el TODO 2 y comprueba:

```sh
mvn test -Dtest=ComprobarLeccion05
```

### Línea a línea

1. `JuegoController(JuegoServicio servicio)`: inyección por constructor, como en la lección 02.
2. `return servicio.listar(genero);`: todo el trabajo lo hace el servicio.
3. `JuegoServicio`: usa la interfaz `IJuegoRepository`: no sabe si los juegos están en memoria o en una base de datos.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Filtrar o buscar en el controlador</strong><p>La regla queda en la capa web y no se puede reutilizar.</p><p><strong>Solución:</strong> Ponla en el servicio.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Crear el servicio con <code>new</code></strong><p>Pierdes la inyección: el servicio no recibe su repositorio.</p><p><strong>Solución:</strong> Recíbelo por el constructor.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `curl http://localhost:8080/api/juegos`

<details markdown="1">
<summary>Ver respuesta</summary>

[{"id":1,"titulo":"Rally Nebulosa","genero":"Carreras","precio":14.99,"desarrolladora":"Estudio Píxel"},
 {"id":2,"titulo":"Castillo de Bits","genero":"Aventura","precio":9.99,"desarrolladora":"Lumen Games"},
 {"id":3,"titulo":"Órbita Cero","genero":"Estrategia","precio":19.99,"desarrolladora":"Estudio Píxel"}]

</details>

**2.** Comprobador con los TODO 1 y 2

<details markdown="1">
<summary>Ver respuesta</summary>

Las dos primeras comprobaciones en `[ OK ]`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Qué recibe el constructor del controlador?

<details markdown="1">
<summary>Ver solución</summary>

El `JuegoServicio`.

</details>

**B2.** ¿Qué devuelve `listar()`?

<details markdown="1">
<summary>Ver solución</summary>

Lo que devuelve `servicio.listar(genero)`.

</details>

### Estándar

**E1.** Ordena las capas de `GET /api/juegos/2` de fuera hacia dentro.

<details markdown="1">
<summary>Ver solución</summary>

JuegoController → JuegoServicio → JuegoMemoriaRepository.

</details>

### Reto (opcional)

Dibuja en papel el camino de `GET /api/juegos?genero=Aventura` por las tres capas, con el dato que pasa en cada flecha.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-05-1-3-1" data-grupo="spring-05-1-3"><span>Sé recibir el servicio por el constructor.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-3-2" data-grupo="spring-05-1-3"><span>He completado el TODO 2.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-3-3" data-grupo="spring-05-1-3"><span>Sé por qué el controlador no decide.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-3-4" data-grupo="spring-05-1-3"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-05-1-3-5" data-grupo="spring-05-1-3"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-05-1-3" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion05/01-el-controlador/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion05/02-consultar/' | relative_url }}">05.2 · Consultar →</a>
</div>
