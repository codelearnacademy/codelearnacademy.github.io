---
layout: lesson
route: spring
lesson_id: leccionA3
lesson_number: "A3"
title: "Publicar la imagen"
search_title: "Spring · Nivel A3.4.2 · Publicar la imagen"
search_description: "En main, tras las pruebas, el trabajo imagen construye la imagen y la publica en GitHub Container Registry con el token del propio flujo."
permalink: /spring/leccionA3/04-ci-cd/02-publicar-la-imagen/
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

# Publicar la imagen

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A3.4 · CI/CD</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer el trabajo `imagen`.
- Entender los permisos y el token.
- Descargar la imagen publicada.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>En <strong>main</strong>, tras las pruebas, el trabajo <code>imagen</code> construye la imagen y la publica en <strong>GitHub Container Registry</strong> con el token del propio flujo.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA3/A3-4-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA3/A3-4-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de ci.yml. En el centro, qué pasa en tres pasos: 1, Esperar: Solo si pasan las pruebas; 2, Construir: La misma imagen del Dockerfile; 3, Publicar: En ghcr.io, con el token del flujo. A la derecha, qué comprobar: Push a otra rama → Solo se ejecutan las pruebas; Push a main → Pruebas e imagen. Debajo: de un push a una imagen lista para cualquier servidor." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de ci.yml. En el centro, qué pasa en tres pasos: 1, Esperar: Solo si pasan las pruebas; 2, Construir: La misma imagen del Dockerfile; 3, Publicar: En ghcr.io, con el token del flujo. A la derecha, qué comprobar: Push a otra rama → Solo se ejecutan las pruebas; Push a main → Pruebas e imagen. Debajo: de un push a una imagen lista para cualquier servidor.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>if: github.ref == 'refs/heads/main'</code>: solo en la rama principal.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Solo si pasan las pruebas. La misma imagen del Dockerfile. En ghcr.io, con el token del flujo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>Push a otra rama: solo se ejecutan las pruebas.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> de un push a una imagen lista para cualquier servidor.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**.github/workflows/ci.yml**

{% raw %}
```yaml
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

Haz push a main y, cuando termine, descarga la imagen:

```sh
docker pull ghcr.io/TU_USUARIO/TU_REPOSITORIO:latest
```

### Línea a línea

1. `if: github.ref == 'refs/heads/main'`: solo en la rama principal.
2. `permissions: packages: write`: el flujo puede publicar paquetes.
3. `secrets.GITHUB_TOKEN`: token temporal que crea GitHub: no hay que guardar ninguna clave.
4. `ghcr.io/usuario/repositorio:latest`: dónde queda la imagen.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>denied: permission_denied</code></pre><p>Falta <code>packages: write</code>.</p><p><strong>Solución:</strong> Añade los permisos al trabajo.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Etiquetar siempre <code>latest</code></strong><p>No sabes qué versión hay en cada servidor.</p><p><strong>Solución:</strong> Añade también la etiqueta con el commit (<code>github.sha</code>).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** Push a otra rama

<details markdown="1">
<summary>Ver respuesta</summary>

Solo se ejecutan las pruebas

</details>

**2.** Push a main

<details markdown="1">
<summary>Ver respuesta</summary>

Pruebas e imagen; aparece en «Packages» del repositorio

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** ¿En qué rama se publica la imagen?

<details markdown="1">
<summary>Ver solución</summary>

En main.

</details>

**B2.** ¿Qué token se usa?

<details markdown="1">
<summary>Ver solución</summary>

`GITHUB_TOKEN`.

</details>

### Estándar

**E1.** ¿Por qué no hace falta guardar una clave para publicar?

<details markdown="1">
<summary>Ver solución</summary>

Porque GitHub da un token temporal al flujo con los permisos indicados.

</details>

### Reto (opcional)

Añade a `tags` una segunda etiqueta con el commit (la expresión `github.sha` de GitHub Actions) y comprueba que aparecen las dos.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A3-4-2-1" data-grupo="spring-A3-4-2"><span>Sé leer el trabajo <code>imagen</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-2-2" data-grupo="spring-A3-4-2"><span>Sé de dónde sale el token.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-2-3" data-grupo="spring-A3-4-2"><span>Sé descargar la imagen.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-2-4" data-grupo="spring-A3-4-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A3-4-2-5" data-grupo="spring-A3-4-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A3-4-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA3/04-ci-cd/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA3/#practica-guiada' | relative_url }}">Práctica guiada de la lección →</a>
</div>
