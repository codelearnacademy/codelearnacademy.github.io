---
layout: lesson
route: java
lesson_id: leccion03
lesson_number: "03"
title: "Lanzar y crear excepciones"
search_title: "Lección 03 · Lanzar y crear excepciones"
search_description: "Tu código también puede avisar de problemas: throw new IllegalArgumentException('...') lanza una excepción. Puedes crear las tuyas con una clase que hereda de Exception: es una excepción propia. Si es comprobada, el método la declara con throws y quien lo llama debe tratarla."
permalink: /java/leccion03/23-lanzar-y-crear-excepciones/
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

# Lanzar y crear excepciones

<div class="cla-badges"><span class="cla-badge">Nivel 7 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Lanzar una excepción con `throw` cuando un dato no es válido.
- Crear una excepción propia y declararla con `throws`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 6 y los métodos de la lección 02.

<div class="cla-note"><strong>En una frase</strong><p>Tu código también puede avisar de problemas: <code>throw new IllegalArgumentException("...")</code> lanza una excepción. Puedes crear las tuyas con una clase que hereda de <code>Exception</code>: es una <a href="{{ '/java/glosario/' | relative_url }}#excepcion-propia">excepción propia</a>. Si es comprobada, el método la declara con <a href="{{ '/java/glosario/' | relative_url }}#throws">throws</a> y quien lo llama debe tratarla.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/23.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/23.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la clase CombustibleInsuficienteException y el método saltar con throw. En el centro, saltar con 100 y 30 devuelve 70; saltar con 20 y 30 lanza la excepción, que sube por una flecha hasta el catch de main, mientras la línea siguiente queda tachada. A la derecha, la salida." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la clase CombustibleInsuficienteException y el método saltar con throw. En el centro, saltar con 100 y 30 devuelve 70; saltar con 20 y 30 lanza la excepción, que sube por una flecha hasta el catch de main, mientras la línea siguiente queda tachada. A la derecha, la salida.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>El método <code>saltar</code> lanza excepciones con <code>throw</code>; una de ellas es una clase propia que hereda de <code>Exception</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El primer salto funciona. El segundo lanza la excepción, que sube hasta el <code>catch</code> de <code>main</code>. La línea siguiente no se ejecuta.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p><code>Salto hecho. Quedan 70</code> y el mensaje de la excepción: faltan 10 litros.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Con <code>throw</code> avisas de un problema; con una excepción propia, el aviso tiene nombre y mensaje del juego.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {

    static class CombustibleInsuficienteException extends Exception {
        CombustibleInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static int saltar(int combustible, int coste) throws CombustibleInsuficienteException {
        if (coste <= 0) {
            throw new IllegalArgumentException("el coste debe ser positivo");
        }
        if (combustible < coste) {
            throw new CombustibleInsuficienteException("faltan " + (coste - combustible) + " litros");
        }
        return combustible - coste;
    }

    public static void main(String[] args) {
        try {
            int queda = saltar(100, 30);
            System.out.println("Salto hecho. Quedan " + queda);
            saltar(20, 30);
            System.out.println("Esta linea no se ejecuta");
        } catch (CombustibleInsuficienteException e) {
            System.out.println("No se puede saltar: " + e.getMessage());
        }
    }
}
```

Guarda el código en `MisionMarte.java` y ejecútalo con `java MisionMarte.java`.

**Resultado esperado**

```text
Salto hecho. Quedan 70
No se puede saltar: faltan 10 litros
```

### Línea a línea

1. `static class CombustibleInsuficienteException extends Exception` crea una excepción propia **comprobada**. El nombre termina en `Exception`, por convención.
2. Su constructor recibe el mensaje y se lo pasa a `Exception` con `super(mensaje)`. Lo entenderás del todo con la herencia (lección 04).
3. `throws CombustibleInsuficienteException` en la cabecera avisa de que el método puede lanzarla.
4. `throw new IllegalArgumentException(...)` lanza una excepción de Java para un parámetro no válido. Es no comprobada: no hace falta declararla.
5. Cuando se lanza la excepción, el método termina en ese punto. En `main`, se salta la línea siguiente y se ejecuta el `catch`.
6. La clase de la excepción está dentro de `MisionMarte` para tenerlo todo en un archivo. En un proyecto, cada clase va en su propio archivo.

### ¿Qué excepción lanzo?

| Situación | Excepción |
|---|---|
| Un parámetro no es válido (vidas negativas, nombre vacío) | `IllegalArgumentException` |
| El objeto no está en un estado que permita la acción (disparar con la nave destruida) | `IllegalStateException` |
| Un problema propio del juego que quien llama debe tratar | Tu excepción comprobada, como `CombustibleInsuficienteException` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Llamar a un método con throws sin tratar la excepción</strong><pre><code>int queda = saltar(100, 30);   // sin try ni throws</code></pre><p>Resultado:</p><pre><code>MisionMarte.java:20: error: unreported exception CombustibleInsuficienteException; must be caught or declared to be thrown
        int queda = saltar(100, 30);
                          ^
1 error</code></pre><p><strong>Solución:</strong> La excepción es comprobada: rodea la llamada con <code>try</code> y <code>catch</code>, o añade <code>throws CombustibleInsuficienteException</code> a la cabecera del método que llama.</p></div>

**Compruébalo.** ¿Qué pasa con `saltar(100, 0)`?

<details markdown="1">
<summary>Ver respuesta</summary>

**Lanza `IllegalArgumentException: el coste debe ser positivo`.** Como el `catch` de `main` no la atiende, el programa se detiene.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la palabra que lanza la excepción.

```java
if (vidas < 0) {
    ___ new IllegalArgumentException("vidas negativas");
}
```

<details markdown="1">
<summary>Ver solución</summary>

```java
if (vidas < 0) {
    throw new IllegalArgumentException("vidas negativas");
}
```

</details>

**B2.** ¿De qué clase debe heredar una excepción propia **comprobada**?

<details markdown="1">
<summary>Ver solución</summary>

De **`Exception`**. Si heredara de `RuntimeException`, sería no comprobada.

</details>

**B3.** Escribe la cabecera de `static void repostar(int litros)` que declara que puede lanzar `DepositoLlenoException`.

<details markdown="1">
<summary>Ver solución</summary>

```java
static void repostar(int litros) throws DepositoLlenoException {
```

</details>

### Estándar

**E1.** Crea `MunicionAgotadaException` (comprobada) y un método `static int disparar(int balas)` que la lance con el mensaje `sin balas` cuando `balas` sea 0 y, si no, devuelva `balas - 1`. Dispara con 1 bala y después con 0, capturando la excepción.

Resultado esperado:

```text
Quedan 0 balas
No se puede disparar: sin balas
```

**E2.** Haz que `static int vidasIniciales(int vidas)` lance `IllegalArgumentException("vidas fuera de rango: " + vidas)` si no están entre 1 y 9. Prueba con 12 y muestra el mensaje en un `catch`.

Resultado esperado:

```text
vidas fuera de rango: 12
```

### Reto (opcional)

Añade a tu excepción propia un campo `private final int litrosQueFaltan` con su getter, y úsalo en el `catch` para ofrecer repostar exactamente esa cantidad.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l03-n7-1" data-grupo="l03-n7"><span>Sé lanzar una excepción con <code>throw</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n7-2" data-grupo="l03-n7"><span>Sé crear una excepción propia.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n7-3" data-grupo="l03-n7"><span>Sé cuándo hace falta <code>throws</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l03-n7-4" data-grupo="l03-n7"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l03-n7" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion03/22-capturar-excepciones/' | relative_url }}">← Capturar excepciones: try, catch y finally</a>
  <a href="{{ '/java/leccion03/24-probar-y-depurar/' | relative_url }}">Probar y depurar: assert, depurador y JUnit →</a>
</div>
