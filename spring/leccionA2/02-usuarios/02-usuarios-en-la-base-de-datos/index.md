---
layout: lesson
route: spring
lesson_id: leccionA2
lesson_number: "A2"
title: "Usuarios en la base de datos"
search_title: "Spring · Nivel A2.2.2 · Usuarios en la base de datos"
search_description: "Spring Security pide el usuario a tu UserDetailsService, que lo busca en la tabla y devuelve su hash y su rol; después compara la clave con BCrypt."
permalink: /spring/leccionA2/02-usuarios/02-usuarios-en-la-base-de-datos/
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

# Usuarios en la base de datos

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 2</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span><span class="cla-badge">A2.2 · Usuarios</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Leer `UsuarioRepository` y la tabla `usuarios`.
- Implementar `UserDetailsService`.
- Completar el TODO 4.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** el nivel anterior terminado.

<div class="cla-note"><strong>En una frase</strong><p>Spring Security pide el usuario a tu <strong><code>UserDetailsService</code></strong>, que lo busca en la tabla y devuelve su hash y su rol; después compara la clave con BCrypt.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/spring/leccionA2/A2-2-2.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/spring/leccionA2/A2-2-2.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de UsuarioDetailsService.java. En el centro, qué pasa en tres pasos: 1, Buscar: El usuario por su nombre; 2, Devolver: Hash y rol; 3, Comparar: Spring Security usa BCrypt. A la derecha, qué comprobar: -u ana:ana123 en un POST → 201; -u ana:mal → 401; -u pepe:x → 401. Debajo: tú das el usuario; Spring Security comprueba la clave." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de UsuarioDetailsService.java. En el centro, qué pasa en tres pasos: 1, Buscar: El usuario por su nombre; 2, Devolver: Hash y rol; 3, Comparar: Spring Security usa BCrypt. A la derecha, qué comprobar: -u ana:ana123 en un POST → 201; -u ana:mal → 401; -u pepe:x → 401. Debajo: tú das el usuario; Spring Security comprueba la clave.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p><code>loadUserByUsername(nombre)</code>: la llama Spring Security con el usuario de la cabecera.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El usuario por su nombre. Hash y rol. Spring Security usa BCrypt.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué compruebas</strong><p><code>-u ana:ana123</code> en un POST: <code>201</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> tú das el usuario; Spring Security comprueba la clave.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**src/main/java/aula/juegos/seguridad/UsuarioDetailsService.java**

```java
@Service
public class UsuarioDetailsService implements UserDetailsService {
    private final UsuarioRepository usuarios;

    public UsuarioDetailsService(UsuarioRepository usuarios) {
        this.usuarios = usuarios;
    }

    @Override
    public UserDetails loadUserByUsername(String nombre) {
        Usuario usuario = usuarios.buscar(nombre)
                .orElseThrow(() -> new UsernameNotFoundException("No existe el usuario " + nombre));
        return User.withUsername(usuario.nombre())
                .password(usuario.claveHash())
                .roles(usuario.rol())
                .build();
    }
}
```

**src/main/java/aula/juegos/seguridad/UsuarioRepository.java**

```java
public void crearTablaSiNoExiste() {
    jdbc.sql("""
            CREATE TABLE IF NOT EXISTS usuarios (
                nombre     VARCHAR(40)  PRIMARY KEY,
                clave_hash VARCHAR(100) NOT NULL,
                rol        VARCHAR(10)  NOT NULL
            )""").update();
}

public Optional<Usuario> buscar(String nombre) {
    return jdbc.sql("SELECT nombre, clave_hash, rol FROM usuarios WHERE nombre = ?")
            .param(nombre)
            .query((fila, n) -> new Usuario(fila.getString("nombre"), fila.getString("clave_hash"), fila.getString("rol")))
            .optional();
}
```

Completa el TODO 4 y prueba con un usuario correcto, una clave mal y un usuario que no existe (`curl -u`).

### Línea a línea

1. `loadUserByUsername(nombre)`: la llama Spring Security con el usuario de la cabecera.
2. `UsernameNotFoundException`: usuario desconocido: 401.
3. `.roles(usuario.rol())`: `ADMIN` se convierte en la autoridad `ROLE_ADMIN`.
4. SQL estándar: la misma tabla funciona en SQLite y en PostgreSQL.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Devolver <code>null</code> si no existe</strong><p>Spring Security falla con un error interno.</p><p><strong>Solución:</strong> Lanza <code>UsernameNotFoundException</code>.</p></div>

<div class="cla-note cla-note--warning"><strong>Error habitual</strong><pre><code>.roles(&quot;ROLE_ADMIN&quot;)</code></pre><p><code>roles</code> ya añade el prefijo <code>ROLE_</code>.</p><p><strong>Solución:</strong> Escribe solo <code>ADMIN</code>.</p></div>

**Compruébalo.** Antes de ejecutar, escribe qué crees que pasará en cada caso. Después compruébalo y abre la respuesta.

**1.** `-u ana:ana123` en un POST

<details markdown="1">
<summary>Ver respuesta</summary>

`201`

</details>

**2.** `-u ana:mal`

<details markdown="1">
<summary>Ver respuesta</summary>

`401`

</details>

**3.** `-u pepe:x`

<details markdown="1">
<summary>Ver respuesta</summary>

`401`

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe el `return` de `loadUserByUsername`.

<details markdown="1">
<summary>Ver solución</summary>

```java
return User.withUsername(usuario.nombre())
        .password(usuario.claveHash())
        .roles(usuario.rol())
        .build();
```

</details>

**B2.** ¿Qué excepción lanza si no existe?

<details markdown="1">
<summary>Ver solución</summary>

`UsernameNotFoundException`.

</details>

### Estándar

**E1.** ¿Quién compara la clave con el hash?

<details markdown="1">
<summary>Ver solución</summary>

Spring Security, con el `PasswordEncoder` del TODO 1.

</details>

### Reto (opcional)

Añade un método para cambiar la clave de un usuario y un endpoint `PUT /api/usuarios/yo/clave` solo para usuarios autenticados.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="spring-A2-2-2-1" data-grupo="spring-A2-2-2"><span>Sé implementar <code>UserDetailsService</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-2-2" data-grupo="spring-A2-2-2"><span>Sé qué hace <code>roles</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-2-3" data-grupo="spring-A2-2-2"><span>He completado el TODO 4.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-2-4" data-grupo="spring-A2-2-2"><span>He hecho los 2 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="spring-A2-2-2-5" data-grupo="spring-A2-2-2"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="spring-A2-2-2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/spring/leccionA2/02-usuarios/' | relative_url }}">← Volver a la sublección</a>
  <a href="{{ '/spring/leccionA2/03-seguridad-para-apis/' | relative_url }}">A2.3 · Seguridad para APIs →</a>
</div>
