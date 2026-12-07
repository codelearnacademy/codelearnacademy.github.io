---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Claves con BCrypt"
search_title: "Spring · Nivel A2.2.1 · Claves con BCrypt"
search_description: "Nunca se guarda la clave: se guarda su hash BCrypt, de un solo sentido, con sal y lento a propósito."
permalink: /spring/leccionA2/02-usuarios/01-claves-con-bcrypt/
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

# Claves con BCrypt

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.2 · Usuarios</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Explicar qué es un hash y por qué no se guarda la clave.
- Guardar los usuarios con `encode`.
- Completar el TODO 5.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** la sublección A2.1 terminada.

<div class="cla-note"><strong>En una frase</strong><p>Nunca se guarda la clave: se guarda su <strong>hash BCrypt</strong>, de un solo sentido, con sal y lento a propósito.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-2-1.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-2-1.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de UsuariosIniciales.java. En el centro, qué pasa en tres pasos: 1, Cifrar: encode da un hash de un solo sentido; 2, Sal: Cada hash es distinto; 3, Comprobar: matches compara clave y hash. A la derecha, qué comprobar: La tabla usuarios → Dos filas; clave_hash empieza por $2a$; Arranca dos veces y compara los hashes → Cambian. Debajo: la clave no se guarda nunca: solo su huella." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de UsuariosIniciales.java. En el centro, qué pasa en tres pasos: 1, Cifrar: encode da un hash de un solo sentido; 2, Sal: Cada hash es distinto; 3, Comprobar: matches compara clave y hash. A la derecha, qué comprobar: La tabla usuarios → Dos filas; clave_hash empieza por $2a$; Arranca dos veces y compara los hashes → Cambian. Debajo: la clave no se guarda nunca: solo su huella.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>codificador.encode(clave)</code>: <code>ana123</code> → <code>$2a$10$…</code> (60 caracteres).</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>encode</code> da un hash de un solo sentido. Cada hash es distinto. <code>matches</code> compara clave y hash.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p>La tabla <code>usuarios</code>: dos filas; <code>clave_hash</code> empieza por <code>$2a$</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> la clave no se guarda nunca: solo su huella.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/seguridad/UsuariosIniciales.java**

```java
@Component
public class UsuariosIniciales implements CommandLineRunner {
    private final UsuarioRepository usuarios;
    private final PasswordEncoder codificador;
    private final String adminClave;
    private final String jugadorClave;

    public UsuariosIniciales(UsuarioRepository usuarios, PasswordEncoder codificador,
                             @Value("${pixelplay.usuarios.admin-clave}") String adminClave,
                             @Value("${pixelplay.usuarios.jugador-clave}") String jugadorClave) {
        this.usuarios = usuarios;
        this.codificador = codificador;
        this.adminClave = adminClave;
        this.jugadorClave = jugadorClave;
    }

    @Override
    public void run(String... args) {
        usuarios.crearTablaSiNoExiste();
        guardar("admin", adminClave, "ADMIN");
        guardar("ana", jugadorClave, "JUGADOR");
    }

    private void guardar(String nombre, String clave, String rol) {
        usuarios.guardar(new Usuario(nombre, codificador.encode(clave), rol));
    }
}
```

Completa el TODO 5, arranca y mira la tabla:

```sh
sqlite3 data/juegos.sqlite3 "SELECT nombre, clave_hash, rol FROM usuarios;"
```

### Línea a línea

1. `codificador.encode(clave)`: `ana123` → `$2a$10$…` (60 caracteres).
2. Sal: dos usuarios con la misma clave tienen hashes distintos.
3. Lento: probar millones de claves cuesta mucho tiempo.
4. `guardar` sustituye: al arrancar, el hash siempre corresponde a la clave de la configuración.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Guardar <code>clave</code> en lugar de <code>encode(clave)</code></strong><p>Si alguien lee la tabla, tiene todas las claves.</p><p><strong>Solución:</strong> Guarda siempre el hash.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual: Comparar hashes con <code>equals</code></strong><p>Cada <code>encode</code> da un hash distinto.</p><p><strong>Solución:</strong> Usa <code>codificador.matches(clave, hash)</code> (lo hace Spring Security).</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** La tabla `usuarios`

<details markdown="1">
<summary>Ver respuesta</summary>

Dos filas; `clave_hash` empieza por `$2a$`

</details>

**2.** Arranca dos veces y compara los hashes

<details markdown="1">
<summary>Ver respuesta</summary>

Cambian: la sal es nueva en cada `encode`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el cuerpo de `guardar`.

<details markdown="1">
<summary>Ver solución</summary>

```java
usuarios.guardar(new Usuario(nombre, codificador.encode(clave), rol));
```

</details>

**B2.** ¿Por empieza el hash BCrypt?

<details markdown="1">
<summary>Ver solución</summary>

Por `$2a$` (o `$2b$`).

</details>

### Estándar

**E1.** ¿Por qué dos hashes de `ana123` son distintos?

<details markdown="1">
<summary>Ver solución</summary>

Porque BCrypt añade una sal aleatoria en cada `encode`.

</details>

### Reto (opcional)

Escribe un `main` que imprima `encode("ana123")` tres veces y `matches("ana123", hash)` para cada uno.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-2-1-1" data-grupo="spring-A2-2-1"><span>Sé qué es un hash.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-1-2" data-grupo="spring-A2-2-1"><span>Sé por qué BCrypt.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-1-3" data-grupo="spring-A2-2-1"><span>He completado el TODO 5.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-1-4" data-grupo="spring-A2-2-1"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-1-5" data-grupo="spring-A2-2-1"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-2-1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/02-usuarios/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/02-usuarios/02-usuarios-en-la-base-de-datos/' | relative_url }}">A2.2.2 · Usuarios en la base de datos →</a>
</div>
