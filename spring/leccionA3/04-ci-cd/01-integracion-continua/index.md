---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Integración continua con GitHub Actions"
search_title: "Spring · Nivel A3.4.1 · Integración continua con GitHub Actions"
search_description: "Un flujo de GitHub Actions se ejecuta en cada push: descarga el código, prepara Java 21 y lanza mvn -B test; si algo falla, el commit sale en rojo."
permalink: /spring/leccionA3/04-ci-cd/01-integracion-continua/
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

# Integración continua con GitHub Actions

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.4 · CI/CD</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer un flujo de GitHub Actions.
- Ejecutar las pruebas en cada push.
- Completar el TODO 7.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A3.3 terminada; GitHub es opcional.

<div class="cla-note"><strong>En una frase</strong><p>Un <strong>flujo</strong> de GitHub Actions se ejecuta en cada push: descarga el código, prepara Java 21 y lanza <strong><code>mvn -B test</code></strong>; si algo falla, el commit sale en rojo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-4-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-4-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ci.yml. En el centro, qué pasa en tres pasos: 1, Push: Dispara el flujo; 2, Probar: mvn -B test en una máquina limpia; 3, Avisar: Verde o rojo en cada commit. A la derecha, qué comprobar: Push con todo en verde → El flujo «CI» en verde; Push con una prueba rota → El paso «Pruebas» en rojo; Comprobador completo → === COMPROBADOR LECCIÓN A3 ·…. Debajo: nadie sube código sin que las pruebas lo vean." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ci.yml. En el centro, qué pasa en tres pasos: 1, Push: Dispara el flujo; 2, Probar: mvn -B test en una máquina limpia; 3, Avisar: Verde o rojo en cada commit. A la derecha, qué comprobar: Push con todo en verde → El flujo «CI» en verde; Push con una prueba rota → El paso «Pruebas» en rojo; Comprobador completo → === COMPROBADOR LECCIÓN A3 ·…. Debajo: nadie sube código sin que las pruebas lo vean.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>on: push</code> y <code>pull_request</code>: cuándo se ejecuta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Dispara el flujo. <code>mvn -B test</code> en una máquina limpia. Verde o rojo en cada commit.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Push con todo en verde: el flujo «CI» en verde.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> nadie sube código sin que las pruebas lo vean.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**.github/workflows/ci.yml**

{% raw %}
```yaml
name: CI

on:
  push:
  pull_request:

jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
          cache: maven
      - name: Pruebas
        run: mvn -B test

  imagen:
    needs: pruebas
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ghcr.io/${{ github.repository }}:latest
```
{% endraw %}

Completa el TODO 7. Si tienes GitHub, sube el proyecto a un repositorio y abre la pestaña **Actions**.

### Línea a línea

1. `on: push` y `pull_request`: cuándo se ejecuta.
2. `actions/setup-java` con `cache: maven`: Java 21 y las dependencias guardadas entre ejecuciones.
3. `mvn -B test`: todas las pruebas: comprobadores y las tuyas de la A1.
4. `needs: pruebas`: la imagen solo se construye si las pruebas pasan.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: El flujo no aparece</strong><p>El archivo no está en <code>.github/workflows/</code>.</p><p><strong>Solución:</strong> Revisa la ruta exacta.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: <code>PostgresContenedorTest</code> en la CI</strong><p>En GitHub sí hay Docker: la prueba se ejecuta.</p><p><strong>Solución:</strong> Es lo que queremos: prueba contra PostgreSQL real.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Push con todo en verde

<details markdown="1">
<summary>Ver respuesta</summary>

El flujo «CI» en verde

</details>

**2.** Push con una prueba rota

<details markdown="1">
<summary>Ver respuesta</summary>

El paso «Pruebas» en rojo y el commit con una ✗

</details>

**3.** Comprobador completo

<details markdown="1">
<summary>Ver respuesta</summary>

=== COMPROBADOR LECCIÓN A3 · Configuración, observación y despliegue ===
[ OK ]   Las claves están en el record UsuariosProperties (TODO 1)
[ OK ]   La clave de admin sale de la variable PIXELPLAY_ADMIN_CLAVE (TODO 2)
[ OK ]   /actuator/health responde UP sin credenciales
[ OK ]   /actuator/metrics pide el rol ADMIN
[ OK ]   La métrica pixelplay.juegos vale 3 con el perfil memoria (TODO 3 y 4)
[ OK ]   El Dockerfile tiene una etapa final con el JRE 21 y un usuario sin privilegios (TODO 5)
[ OK ]   compose.yaml espera a que PostgreSQL esté listo (TODO 6)
[ OK ]   El flujo de CI ejecuta las pruebas (TODO 7)
PRUEBAS SUPERADAS: 8 / 8

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el paso del TODO 7.

<details markdown="1">
<summary>Ver solución</summary>

```java
- name: Pruebas
  run: mvn -B test
```

</details>

**B2.** ¿Qué significa `-B`?

<details markdown="1">
<summary>Ver solución</summary>

Modo por lotes: sin preguntas ni barras de progreso.

</details>

### Estándar

**E1.** ¿Qué pasa con el trabajo `imagen` si fallan las pruebas?

<details markdown="1">
<summary>Ver solución</summary>

No se ejecuta: depende de `pruebas` con `needs`.

</details>

### Reto (opcional)

Añade una insignia del estado de la CI al README del repositorio.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-4-1-1" data-grupo="spring-A3-4-1"><span>Sé leer un flujo de Actions.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-1-2" data-grupo="spring-A3-4-1"><span>Sé cuándo se ejecuta.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-1-3" data-grupo="spring-A3-4-1"><span>He completado el TODO 7.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-1-4" data-grupo="spring-A3-4-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-1-5" data-grupo="spring-A3-4-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-4-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/04-ci-cd/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/04-ci-cd/02-publicar-la-imagen/' | relative_url }}">A3.4.2 · Publicar la imagen →</a>
</div>
