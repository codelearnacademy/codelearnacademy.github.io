---
layout: lesson
route: java
lesson_id: leccion01
lesson_number: "01"
title: "Instalar y comprobar el JDK"
search_title: "Lección 01 · Instalar y comprobar el JDK"
search_description: "Para programar necesitas el JDK. Al instalarlo, el sistema debe saber dónde están java y javac: lo indica la variable de entorno PATH. Lo compruebas en la terminal con java -version y javac -version."
permalink: /java/leccion01/02-instalar-y-comprobar-el-jdk/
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

# Instalar y comprobar el JDK

<div class="cla-badges"><span class="cla-badge">Nivel 2 de 8</span><span class="cla-badge">30 min</span><span class="cla-badge cla-badge--strong">Imprescindible</span></div>

## Qué vas a conseguir
{: #que-vas-a-conseguir }

- Instalar el JDK 21 y comprobarlo con `java -version` y `javac -version`.
- Saber para qué sirven las variables de entorno `PATH` y `JAVA_HOME`.
- Configurar el IDE para que use el JDK 21.

## Punto de partida
{: #punto-de-partida }

**Necesitas:** El nivel 1. En el aula, el JDK ya está instalado: solo tienes que comprobarlo.

<div class="cla-note"><strong>En una frase</strong><p>Para programar necesitas el JDK. Al instalarlo, el sistema debe saber dónde están <code>java</code> y <code>javac</code>: lo indica la <a href="{{ '/java/glosario/' | relative_url }}#variable-de-entorno">variable de entorno</a> <code>PATH</code>. Lo compruebas en la <a href="{{ '/java/glosario/' | relative_url }}#terminal">terminal</a> con <code>java -version</code> y <code>javac -version</code>.</p></div>

## Mapa visual
{: #mapa-visual }

<figure class="cla-diagram cla-diagram--ayuda">
  <a href="{{ '/assets/images/java/conceptos/02.svg' | relative_url }}" aria-label="Ampliar la infografía"><img src="{{ '/assets/images/java/conceptos/02.svg' | relative_url }}" alt="Tres paneles. A la izquierda, el programa que muestra la versión y la carpeta del JDK. En el centro, la terminal pregunta por javac, la variable PATH la lleva hasta la carpeta bin del JDK 21 y allí encuentra java y javac. A la derecha, la salida: la versión 21, la carpeta del JDK y el sistema operativo." loading="lazy" decoding="async" style="max-width:100%;height:auto"></a>
  <details class="cla-img-ayuda">
    <summary>¿Qué muestra la imagen?</summary>
    <p>Tres paneles. A la izquierda, el programa que muestra la versión y la carpeta del JDK. En el centro, la terminal pregunta por javac, la variable PATH la lleva hasta la carpeta bin del JDK 21 y allí encuentra java y javac. A la derecha, la salida: la versión 21, la carpeta del JDK y el sistema operativo.</p>
  </details>
</figure>

<details class="cla-comprender">
<summary>Te ayudo a comprenderlo</summary>
<ol class="cla-comprender-pasos">
  <li class="cla-comprender-paso cla-comprender-paso--1"><span aria-hidden="true">1</span><div><strong>El código</strong><p>El programa pregunta a Java su versión completa, la carpeta donde está instalado y el sistema operativo.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--2"><span aria-hidden="true">2</span><div><strong>Qué pasa</strong><p>Al instalar el JDK, la variable <code>PATH</code> le dice al sistema dónde están <code>java</code> y <code>javac</code>. Así la terminal los encuentra.</p></div></li>
  <li class="cla-comprender-paso cla-comprender-paso--3"><span aria-hidden="true">3</span><div><strong>Qué sale</strong><p>Una versión que empieza por 21 y la carpeta del JDK. La ruta cambia según el equipo.</p></div></li>
</ol>
<p class="cla-comprender-resumen"><strong>En resumen:</strong> Si <code>java -version</code> y <code>javac -version</code> muestran 21, ya puedes programar.</p>
</details>

## Ejemplo guiado
{: #ejemplo-guiado }

**1. Instala el JDK 21.** Descarga *Eclipse Temurin 21 (LTS)* desde [adoptium.net](https://adoptium.net/) para tu sistema. En el instalador de Windows, activa *Add to PATH* y *Set JAVA_HOME variable*. En Ubuntu: `sudo apt install openjdk-21-jdk`.

**2. Compruébalo en una terminal nueva:**

```text
java -version
javac -version
```

Las dos respuestas deben empezar por 21. Así responde un equipo con Ubuntu:

```text
openjdk version "21.0.13.1" 2026-11-17
OpenJDK Runtime Environment (build 21.0.13.1+2-1-24.04.1-Ubuntu)
OpenJDK 64-Bit Server VM (build 21.0.13.1+2-1-24.04.1-Ubuntu, mixed mode, sharing)
javac 21.0.13.1
```

**3. Prepara el IDE.** En IntelliJ IDEA: *File → Project Structure → Project → SDK* y elige el JDK 21. En VS Code: instala el *Extension Pack for Java* y, en la paleta de comandos, usa *Java: Configure Java Runtime* para elegir el 21.

**4. Ejecuta este programa**, que te dice qué Java estás usando:

**MisionMarte.java**

```java
public class MisionMarte {
    public static void main(String[] args) {
        System.out.println("Version completa: " + Runtime.version());
        System.out.println("JDK instalado en: " + System.getProperty("java.home"));
        System.out.println("Sistema operativo: " + System.getProperty("os.name"));
    }
}
```

Guarda el código en un archivo `MisionMarte.java` y ejecútalo desde una terminal abierta en esa carpeta con `java MisionMarte.java`.

**Resultado esperado**

```text
Version completa: 21.0.13.1+2-1-24.04.1-Ubuntu
JDK instalado en: /usr/lib/jvm/java-21-openjdk-amd64
Sistema operativo: Linux
```

Es la salida en un equipo con Ubuntu. En Windows verás otra versión y otra carpeta, como `C:\Program Files\Eclipse Adoptium\…`. Lo importante es que la versión empiece por 21.

### Línea a línea

1. `java -version` muestra la versión de la máquina virtual y `javac -version`, la del compilador. Las dos deben ser 21.
2. `Runtime.version()` devuelve la versión completa: el `21` del principio es la versión; lo que sigue son actualizaciones de seguridad.
3. `System.getProperty("java.home")` es la carpeta donde está instalado el JDK. La variable `JAVA_HOME` debe guardar esa misma ruta.
4. Si `java -version` funciona, pero `javac -version` falla, el `PATH` apunta a una instalación sin compilador. Reinstala el **JDK**.

### Dos variables de entorno

| Variable | Qué guarda | Quién la usa |
|---|---|---|
| `PATH` | La lista de carpetas donde el sistema busca los comandos. Debe incluir la carpeta `bin` del JDK | La terminal, para encontrar `java` y `javac` |
| `JAVA_HOME` | La carpeta del JDK (sin `bin`) | Maven, Gradle y los IDE (nivel 8) |

Para ver `JAVA_HOME`: en Windows, `echo %JAVA_HOME%` (en *cmd*) o `echo $env:JAVA_HOME` (en PowerShell); en Linux y macOS, `echo $JAVA_HOME`.

## Comprobación y errores habituales
{: #comprobacion-y-errores-habituales }

<div class="cla-note cla-note--warning"><strong>Error habitual: La terminal no encuentra javac</strong><pre><code>javac -version</code></pre><p>Resultado:</p><pre><code>'javac' no se reconoce como un comando interno o externo,
programa o archivo por lotes ejecutable.</code></pre><p><strong>Solución:</strong> Es el mensaje de Windows; en Linux sale <code>javac: command not found</code>. El sistema no sabe dónde está el JDK: reinstálalo con <em>Add to PATH</em> o añade su carpeta <code>bin</code> a la variable <code>PATH</code>. Después, <strong>abre una terminal nueva</strong>: las que ya estaban abiertas no ven el cambio.</p></div>

**Compruébalo.** Acabas de instalar el JDK con la terminal abierta y `javac -version` sigue fallando. ¿Qué pruebas primero?

<details markdown="1">
<summary>Ver respuesta</summary>

**Cerrar la terminal y abrir otra.** La terminal lee las variables de entorno al abrirse.

</details>

## Ejercicios propuestos
{: #ejercicios-propuestos }

Hazlos en orden. Los básicos son imprescindibles; los estándar, recomendados; el reto, opcional.

### Básico

**B1.** Escribe los dos comandos que comprueban la instalación.

<details markdown="1">
<summary>Ver solución</summary>

```text
java -version
javac -version
```

</details>

**B2.** ¿En qué carpeta del JDK están los programas `java` y `javac`?

<details markdown="1">
<summary>Ver solución</summary>

En la carpeta **`bin`** del JDK. Esa carpeta es la que debe estar en el `PATH`.

</details>

**B3.** En tu IDE, abre la configuración del proyecto y anota qué JDK usa. ¿Es el 21?

<details markdown="1">
<summary>Ver solución</summary>

Debe aparecer un JDK 21, por ejemplo *temurin-21*. Si sale otro, elige el 21 en *Project Structure → Project → SDK* (IntelliJ) o con *Java: Configure Java Runtime* (VS Code).

</details>

### Estándar

**E1.** Añade al programa una línea que muestre `"JAVA_HOME: " + System.getenv("JAVA_HOME")`. Si sale `null`, la variable no está definida: defínela y vuelve a probar en una terminal nueva. Ejemplo en Ubuntu:

Resultado esperado:

```text
JAVA_HOME: /usr/lib/jvm/java-21-openjdk-amd64
```

**E2.** Guarda la salida de los dos comandos en un archivo `entorno.txt` con `java -version 2> entorno.txt` y `javac -version >> entorno.txt`. Ábrelo. Ejemplo de contenido:

Resultado esperado:

```text
openjdk version "21.0.13.1" 2026-11-17
OpenJDK Runtime Environment (build 21.0.13.1+2-1-24.04.1-Ubuntu)
OpenJDK 64-Bit Server VM (build 21.0.13.1+2-1-24.04.1-Ubuntu, mixed mode, sharing)
javac 21.0.13.1
```

> `java -version` escribe en la salida de errores; por eso se redirige con `2>`. Las rutas y los números exactos dependen de tu equipo: lo que debe coincidir es la versión, 21. Este archivo te servirá para la misión para casa.

### Reto (opcional)

Instala un segundo JDK (por ejemplo, el 17) y averigua cómo elegir en tu IDE cuál usa cada proyecto sin cambiar el `PATH`.

## Qué debes recordar
{: #que-debes-recordar }

Marca lo que ya sabes hacer antes de pasar al siguiente nivel.

<ul class="cla-checklist">
  <li><label><input type="checkbox" data-progreso="l01-n2-1" data-grupo="l01-n2"><span><code>java -version</code> y <code>javac -version</code> me muestran 21.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n2-2" data-grupo="l01-n2"><span>Sé para qué sirven <code>PATH</code> y <code>JAVA_HOME</code>.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n2-3" data-grupo="l01-n2"><span>Mi IDE usa el JDK 21.</span></label></li>
  <li><label><input type="checkbox" data-progreso="l01-n2-4" data-grupo="l01-n2"><span>He hecho los 3 ejercicios básicos.</span></label></li>
</ul>
<p class="cla-progress" data-progreso-para="l01-n2" aria-live="polite" hidden><span class="cla-progress-text"></span><span class="cla-progress-bar" aria-hidden="true"><span class="cla-progress-fill"></span></span></p>

<div class="cla-lesson-nav">
  <a href="{{ '/java/leccion01/01-java-jdk-y-jvm/' | relative_url }}">← Java, el JDK y la JVM</a>
  <a href="{{ '/java/leccion01/03-anatomia-de-misionmarte-java/' | relative_url }}">Anatomía de MisionMarte.java →</a>
</div>
