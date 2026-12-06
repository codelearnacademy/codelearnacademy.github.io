---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Java, el JDK y la JVM"
search_title: "Lección 01 · Java, el JDK y la JVM"
search_description: "Java es un lenguaje: escribes el código en archivos .java. El JDK trae las herramientas para programar, como el compilador javac, que traduce tu código a bytecode. La JVM, la máquina virtual de Java, ejecuta ese bytecode."
permalink: /java/leccion01/01-java-jdk-y-jvm/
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

# Java, el JDK y la JVM

<div class="cla-badges"><span class="cla-badge">Nivel 1 de 8</span><span class="cla-badge">25 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Distinguir el lenguaje Java, el JDK y la JVM.
- Seguir el camino de un programa: código fuente → bytecode → JVM.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** Nada: es el primer nivel de la ruta. Si tu equipo aún no tiene Java, lee el ejemplo y su salida; lo ejecutarás al terminar el nivel 2.

<div class="cla-note"><strong>En una frase</strong><p>Java es un lenguaje: escribes el código en archivos <code>.java</code>. El <a href="{{ '/java/glosario/' | relative_url }}#jdk">JDK</a> trae las herramientas para programar, como el compilador <code>javac</code>, que traduce tu código a <a href="{{ '/java/glosario/' | relative_url }}#bytecode">bytecode</a>. La <a href="{{ '/java/glosario/' | relative_url }}#jvm">JVM</a>, la máquina virtual de Java, ejecuta ese bytecode.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/01.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/01.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el código de MisionMarte.java. En el centro, una caja grande, el JDK, que contiene el compilador javac y la JVM: el archivo .java entra en javac, sale MisionMarte.class y la JVM lo ejecuta. A la derecha, la salida: el título, Java 21 y el nombre de la máquina virtual." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el código de MisionMarte.java. En el centro, una caja grande, el JDK, que contiene el compilador javac y la JVM: el archivo .java entra en javac, sale MisionMarte.class y la JVM lo ejecuta. A la derecha, la salida: el título, Java 21 y el nombre de la máquina virtual.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>Tres <code>println</code> muestran el título, la versión de Java y el nombre de la máquina virtual.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>El compilador <code>javac</code>, que viene en el JDK, traduce <code>MisionMarte.java</code> a bytecode. Después, la JVM ejecuta ese bytecode.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>El título del juego, <code>Java 21</code> y la máquina virtual que ha ejecutado el programa.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Programas en Java, el JDK compila y la JVM ejecuta.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("*** ASTRO PIXEL ***");
        System.out.println("Java " + Runtime.version().feature());
        System.out.println("Maquina virtual: " + System.getProperty("java.vm.name"));
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo desde una terminal abierta en esa carpeta con `java MisionMarte.java`.

**Resultado esperado**

```text
*** ASTRO PIXEL ***
Java 21
Maquina virtual: OpenJDK 64-Bit Server VM
```

La última línea depende de tu JDK. Con Oracle JDK, por ejemplo, sale `Java HotSpot(TM) 64-Bit Server VM`.

### Línea a línea

1. `System.out.println(...)` escribe una línea en la consola. Es la instrucción que más usarás al principio.
2. `"Java " + Runtime.version().feature()` une un texto con el número de la versión de Java que ejecuta el programa: 21.
3. `System.getProperty("java.vm.name")` pregunta a Java el nombre de la máquina virtual que ejecuta tu programa.
4. Los textos de la consola van sin tildes (`Maquina`) para que se vean bien en cualquier terminal, también en Windows.
5. No te preocupes aún por `public class` ni por `main`: los verás pieza a pieza en el nivel 3.

### Las piezas de Java

| Pieza | Qué es | Para qué la necesitas |
|---|---|---|
| **JVM** | La máquina virtual que ejecuta el bytecode | Para ejecutar programas Java |
| **JRE** | La JVM más las bibliotecas estándar de Java | Para ejecutar. Desde Java 11 no se instala por separado: va dentro del JDK |
| **JDK** | El JRE más las herramientas: `javac`, `java`, `javadoc`, `jar`, `javap`… | Para programar: es lo que instalas |
| **OpenJDK** | El proyecto de código abierto del que salen casi todos los JDK (Temurin, Oracle, Microsoft…) | Para elegir de dónde descargar el JDK |

Usamos **Java 21**, una versión [LTS]({{ '/java/glosario/' | relative_url }}#lts) (*Long-Term Support*): recibe actualizaciones de seguridad durante años. Por eso se usa en las empresas y en clase.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: Confundir el compilador con la máquina virtual</strong><pre><code>javac MisionMarte</code></pre><p>Resultado:</p><pre><code>error: Class names, 'MisionMarte', are only accepted if annotation processing is explicitly requested
1 error</code></pre><p><strong>Solución:</strong> <code>javac</code> compila <strong>archivos</strong>, así que necesita la extensión: <code>javac MisionMarte.java</code>. Para <strong>ejecutar</strong> se usa <code>java</code>. Lo practicarás en el nivel 4.</p></div>

**Compruébalo.** ¿Qué herramienta convierte `MisionMarte.java` en bytecode: `java`, `javac` o la JVM?

<details markdown="1">
<summary>Ver respuesta</summary>

**`javac`**, el compilador, que viene en el JDK. Después, la JVM ejecuta ese bytecode; `java` es el comando que la pone en marcha.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Completa la frase: el ___ traduce el código fuente a bytecode y la ___ lo ejecuta.

<details markdown="1">
<summary>Ver solución</summary>

El **compilador** (`javac`) traduce el código a bytecode y la **JVM** lo ejecuta.

</details>

**B2.** Cambia el título por `*** ASTRO PIXEL 2 ***` y vuelve a ejecutar. ¿Qué líneas de la salida cambian?

<details markdown="1">
<summary>Ver solución</summary>

Solo la primera. Las otras dos no dependen del título.

</details>

**B3.** Relaciona cada pieza con lo que hace: JDK, JVM y `javac`.

<details markdown="1">
<summary>Ver solución</summary>

**JDK:** el kit que instalas para programar. **JVM:** ejecuta el bytecode. **`javac`:** compila el código fuente.

</details>

### Estándar

**E1.** Añade una línea que muestre el sistema operativo: `"Sistema: " + System.getProperty("os.name")`. Ejemplo de salida en Windows 11:

Resultado esperado:

```text
*** ASTRO PIXEL ***
Java 21
Maquina virtual: OpenJDK 64-Bit Server VM
Sistema: Windows 11
```

**E2.** Añade otra línea que muestre quién ha creado tu JDK: `"Distribucion: " + System.getProperty("java.vendor")`. Ejemplo con Eclipse Temurin:

Resultado esperado:

```text
Distribucion: Eclipse Adoptium
```

> En los dos ejercicios, la última línea depende de tu equipo: es normal que no coincida letra a letra.

### Reto (opcional)

Busca en la web oficial de Oracle o de Adoptium qué versión LTS de Java salió después de la 21 y en qué año. Escribe la respuesta, con la dirección de la fuente, como texto de un `println`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n1-1" data-grupo="l01-n1"><span>Sé explicar qué hacen el JDK, <code>javac</code> y la JVM.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n1-2" data-grupo="l01-n1"><span>Sé qué es el bytecode.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n1-3" data-grupo="l01-n1"><span>He ejecutado el ejemplo con <code>java MisionMarte.java</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n1-4" data-grupo="l01-n1"><span>He hecho los 3 ejercicios básicos.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n1" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/' | relative_url }}">← Volver a la lección</a>
  <a href="{{ '/java/leccion01/02-instalar-y-comprobar-el-jdk/' | relative_url }}">Instalar y comprobar el JDK →</a>
</div>
