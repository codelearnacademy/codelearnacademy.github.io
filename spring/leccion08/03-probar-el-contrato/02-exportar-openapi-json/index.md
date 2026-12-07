---
layout: lesson
route: spring
lesson_id: leccion08
lesson_number: "08"
title: "Exportar `openapi.json`"
search_title: "Spring · Nivel 08.3.2 · Exportar `openapi.json`"
search_description: "Una prueba pide /v3/api-docs y guarda el contrato en target/openapi.json: así se entrega, se compara y se usa para generar clientes."
permalink: /spring/leccion08/03-probar-el-contrato/02-exportar-openapi-json/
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

# Exportar `openapi.json`

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">20 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">08.3 · Probar el contrato</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Guardar el contrato en un archivo.
- Compararlo entre versiones.
- Entregarlo con el proyecto.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Una prueba pide <code>/v3/api-docs</code> y guarda el contrato en <strong><code>target/openapi.json</code></strong>: así se entrega, se compara y se usa para generar clientes.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccion08/08-3-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccion08/08-3-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ExportarContratoTest.java. En el centro, qué pasa en tres pasos: 1, Pedir: La prueba lee /v3/api-docs; 2, Guardar: target/openapi.json; 3, Usar: Entregar, comparar, generar clientes. A la derecha, qué comprobar: Salida de la prueba → Contrato guardado en …/target/openapi.json; Busca Torre de Cristal en el archivo → Aparece en el ejemplo de…. Debajo: el contrato también se entrega." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ExportarContratoTest.java. En el centro, qué pasa en tres pasos: 1, Pedir: La prueba lee /v3/api-docs; 2, Guardar: target/openapi.json; 3, Usar: Entregar, comparar, generar clientes. A la derecha, qué comprobar: Salida de la prueba → Contrato guardado en …/target/openapi.json; Busca Torre de Cristal en el archivo → Aparece en el ejemplo de…. Debajo: el contrato también se entrega.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>getContentAsString(StandardCharsets.UTF_8)</code>: el contrato como texto, con tildes bien.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>La prueba lee <code>/v3/api-docs</code>. <code>target/openapi.json</code>. Entregar, comparar, generar clientes.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Salida de la prueba: <code>Contrato guardado en …/target/openapi.json</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> el contrato también se entrega.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/test/java/aula/juegos/ExportarContratoTest.java**

```java
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ExportarContratoTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void exportarOpenApi() throws Exception {
        String contrato = mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        Path destino = Path.of("target", "openapi.json");
        Files.createDirectories(destino.getParent());
        Files.writeString(destino, contrato, StandardCharsets.UTF_8);
        System.out.println("Contrato guardado en " + destino.toAbsolutePath());
    }
}
```

Exporta el contrato:

```sh
mvn test -Dtest=ExportarContratoTest
```

### Línea a línea

1. `getContentAsString(StandardCharsets.UTF_8)`: el contrato como texto, con tildes bien.
2. `Files.writeString`: lo guarda en `target/openapi.json`.
3. Comparar: dos versiones del archivo muestran qué ha cambiado en la API.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Tildes rotas en el archivo</strong><p>Se ha leído sin indicar UTF-8.</p><p><strong>Solución:</strong> Usa <code>getContentAsString(StandardCharsets.UTF_8)</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: El archivo desaparece</strong><p><code>mvn clean</code> borra <code>target</code>.</p><p><strong>Solución:</strong> Cópialo fuera si quieres conservarlo.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Salida de la prueba

<details markdown="1">
<summary>Ver respuesta</summary>

`Contrato guardado en …/target/openapi.json`

</details>

**2.** Busca `Torre de Cristal` en el archivo

<details markdown="1">
<summary>Ver respuesta</summary>

Aparece en el ejemplo de `titulo`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿Dónde queda el archivo?

<details markdown="1">
<summary>Ver solución</summary>

`target/openapi.json`.

</details>

**B2.** ¿Qué dirección pide la prueba?

<details markdown="1">
<summary>Ver solución</summary>

`/v3/api-docs`.

</details>

### Estándar

**E1.** ¿Qué cambiaría en `openapi.json` si añades `@Operation` al DELETE?

<details markdown="1">
<summary>Ver solución</summary>

Aparecería `summary` en la operación `delete` de `/api/juegos/{id}`.

</details>

### Reto (opcional)

Guarda el contrato antes y después de la misión y compáralos con `git diff --no-index`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-08-3-2-1" data-grupo="spring-08-3-2"><span>Sé exportar el contrato.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-2-2" data-grupo="spring-08-3-2"><span>Sé para qué sirve el archivo.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-2-3" data-grupo="spring-08-3-2"><span>Sé compararlo entre versiones.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-2-4" data-grupo="spring-08-3-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-08-3-2-5" data-grupo="spring-08-3-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-08-3-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccion08/03-probar-el-contrato/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccion08/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
