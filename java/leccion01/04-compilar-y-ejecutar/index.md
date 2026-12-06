---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Compilar y ejecutar"
search_title: "Lección 01 · Compilar y ejecutar"
search_description: "Compilar es traducir tu código a bytecode: javac MisionMarte.java crea MisionMarte.class. Ejecutar es pedir a la JVM que lo ponga en marcha: java MisionMarte, sin extensión. Con un solo archivo, java MisionMarte.java hace los dos pasos a la vez."
permalink: /java/leccion01/04-compilar-y-ejecutar/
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

# Compilar y ejecutar

<div class="cla-badges"><span class="cla-badge">Nivel 4 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Compilar con `javac` y ejecutar con `java`.
- Saber cuándo basta con `java MisionMarte.java`.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 3.

<div class="cla-note"><strong>En una frase</strong><p><a href="{{ '/java/glosario/' | relative_url }}#compilar">Compilar</a> es traducir tu código a bytecode: <code>javac MisionMarte.java</code> crea <code>MisionMarte.class</code>. Ejecutar es pedir a la JVM que lo ponga en marcha: <code>java MisionMarte</code>, sin extensión. Con un solo archivo, <code>java MisionMarte.java</code> hace los dos pasos a la vez.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/04.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/04.svg' | relative_url }}" alt="Tres paneles. A la izquierda, la terminal con javac MisionMarte.java y java MisionMarte. En el centro, el archivo MisionMarte.java entra en javac, sale MisionMarte.class y la JVM lo ejecuta; debajo, un atajo: java MisionMarte.java hace los dos pasos. A la derecha, la cuenta atrás 3, 2, 1 y DESPEGUE." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, la terminal con javac MisionMarte.java y java MisionMarte. En el centro, el archivo MisionMarte.java entra en javac, sale MisionMarte.class y la JVM lo ejecuta; debajo, un atajo: java MisionMarte.java hace los dos pasos. A la derecha, la cuenta atrás 3, 2, 1 y DESPEGUE.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>En la terminal, dos comandos: <code>javac MisionMarte.java</code> y <code>java MisionMarte</code>.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p><code>javac</code> crea el archivo <code>MisionMarte.class</code> con el bytecode. <code>java</code> arranca la JVM, que lo ejecuta. <code>java MisionMarte.java</code> hace los dos pasos a la vez.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>La cuenta atrás: 3, 2, 1 y <code>DESPEGUE</code>.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Primero se compila con <code>javac</code> y después se ejecuta con <code>java</code>, sin extensión.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Cuenta atras:");
        System.out.println(3);
        System.out.println(2);
        System.out.println(1);
        System.out.println("DESPEGUE");
    }
}
```

**Compilar y ejecutar en dos pasos**, en una terminal abierta en la carpeta del archivo:

```text
javac MisionMarte.java
java MisionMarte
```

Después de `javac` aparece un archivo nuevo, `MisionMarte.class`. Compruébalo con `dir` (Windows) o `ls` (Linux y macOS).

**Resultado esperado**

```text
Cuenta atras:
3
2
1
DESPEGUE
```

### Línea a línea

1. `javac MisionMarte.java` compila. Si no hay errores, no muestra nada y crea `MisionMarte.class`.
2. `java MisionMarte` ejecuta la clase. Se escribe el nombre de la **clase**, sin `.java` ni `.class`.
3. `println(3)` muestra un número y `println("DESPEGUE")`, un texto. Los textos van entre comillas dobles.
4. Si cambias el código, tienes que **volver a compilar**: `java MisionMarte` ejecuta el `.class` antiguo hasta que lo regeneres.
5. `java MisionMarte.java` (desde JDK 11) compila en memoria y ejecuta, sin crear el `.class`. Es cómodo con un solo archivo; con varios archivos se usa `javac`.

### ¿Qué comando uso?

| Quiero… | Comando |
|---|---|
| Compilar | `javac MisionMarte.java` |
| Ejecutar lo compilado | `java MisionMarte` |
| Probar rápido un programa de un archivo | `java MisionMarte.java` |
| Compilar y guardar los `.class` en la carpeta `out` | `javac -d out MisionMarte.java` |
| Ejecutar lo que está en `out` | `java -cp out MisionMarte` |

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Ejecutar con la extensión</strong><pre><code>java MisionMarte.class</code></pre><p>Resultado:</p><pre><code>Error: Could not find or load main class MisionMarte.class
Caused by: java.lang.ClassNotFoundException: MisionMarte.class</code></pre><p><strong>Solución:</strong> Escribe solo el nombre de la clase: <code>java MisionMarte</code>.</p></div>

**Compruébalo.** Cambias `DESPEGUE` por `DESPEGUE!!`, ejecutas `java MisionMarte` y sigue saliendo `DESPEGUE`. ¿Qué ha pasado?

<details markdown="1">
<summary>Ver respuesta</summary>

**No has vuelto a compilar.** `java MisionMarte` ejecuta el `MisionMarte.class` antiguo. Ejecuta antes `javac MisionMarte.java`.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa los dos comandos.

```text
___ MisionMarte.java
___ MisionMarte
```

<details markdown="1">
<summary>Ver solución</summary>

```text
javac MisionMarte.java
java MisionMarte
```

</details>

**B2.** Después de compilar, ¿qué archivo nuevo aparece en la carpeta?

<details markdown="1">
<summary>Ver solución</summary>

`MisionMarte.class`, con el bytecode del programa.

</details>

**B3.** Haz que la cuenta atrás empiece en 5. Compila y ejecuta.

<details markdown="1">
<summary>Ver solución</summary>

```java
System.out.println("Cuenta atras:");
System.out.println(5);
System.out.println(4);
System.out.println(3);
System.out.println(2);
System.out.println(1);
System.out.println("DESPEGUE");
```

</details>

### Estándar

**E1.** Compila guardando el `.class` en una carpeta aparte con `javac -d out MisionMarte.java` y ejecútalo con `java -cp out MisionMarte`. Comprueba que el `.class` está dentro de `out`.

Resultado esperado:

```text
Cuenta atras:
3
2
1
DESPEGUE
```

**E2.** Borra `MisionMarte.class` y ejecuta `java MisionMarte`. Copia el error y explica qué significa.

Resultado esperado:

```text
Error: Could not find or load main class MisionMarte
Caused by: java.lang.ClassNotFoundException: MisionMarte
```

> En el segundo ejercicio, la JVM busca `MisionMarte.class` y no lo encuentra: hay que compilar antes de ejecutar.

### Reto (opcional)

Crea un segundo archivo, `Creditos.java`, con su propio `main`, que muestre los créditos del juego. Compila los dos archivos con un solo comando, `javac *.java`, y ejecuta cada uno.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n4-1" data-grupo="l01-n4"><span>Sé compilar con <code>javac</code> y ejecutar con <code>java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n4-2" data-grupo="l01-n4"><span>Sé por qué hay que volver a compilar después de cada cambio.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n4-3" data-grupo="l01-n4"><span>He hecho los 3 ejercicios básicos.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n4-4" data-grupo="l01-n4"><span>He hecho al menos 1 ejercicio estándar.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n4" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/03-anatomia-de-misionmarte-java/' | relative_url }}">← Anatomía de MisionMarte.java</a>
  <a href="{{ '/java/leccion01/05-bytecode-y-portabilidad/' | relative_url }}">Bytecode y portabilidad →</a>
</div>
