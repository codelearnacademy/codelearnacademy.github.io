---
layout: lesson
route: java
title: Glosario de la ruta Java
search_title: Glosario de la ruta Java
search_description: Definiciones breves, con un ejemplo de ASTRO PÍXEL, de las palabras técnicas de la ruta Java.
permalink: /java/glosario/
lessons:
  - id: leccion-01
    title: "Lección 01"
  - id: leccion-02
    title: "Lección 02"
  - id: leccion-03
    title: "Lección 03"
  - id: leccion-04
    title: "Lección 04"
  - id: leccion-05
    title: "Lección 05"
  - id: leccion-06
    title: "Lección 06"
  - id: leccion-07
    title: "Lección 07"
  - id: leccion-08
    title: "Lección 08"
  - id: leccion-09
    title: "Lección 09"
---

# Glosario

Cada palabra tiene una definición corta y un ejemplo del juego ASTRO PÍXEL. Las lecciones enlazan aquí la primera vez que aparece una palabra nueva.

<div class="cla-note"><strong>En construcción</strong><p>Este glosario crece con la ruta. Recoge las palabras nuevas de cada lección.</p></div>

## Lección 02 · Fundamentos de Java
{: #leccion-02 }

### Variable
{: #variable }

Una caja con nombre que guarda un dato de un tipo. Su valor puede cambiar.
Ejemplo: `int vidas = 3;` y después `vidas = 2;`.

### Tipo
{: #tipo }

Lo que dice qué clase de dato guarda una variable: `int`, `double`, `boolean`, `char`, `String`…
Ejemplo: `vidas` es de tipo `int`.

### Tipo primitivo
{: #tipo-primitivo }

Uno de los 8 tipos básicos de Java, que guardan directamente un valor: `byte`, `short`, `int`, `long`, `float`, `double`, `boolean` y `char`.
Ejemplo: `double combustible = 75.5;`

### Literal
{: #literal }

Un valor escrito tal cual en el código.
Ejemplo: `3`, `75.5`, `'A'`, `"Marte"`, `225_000_000L`.

### var
{: #var }

Palabra que deja que Java deduzca el tipo de una variable local a partir de su valor inicial.
Ejemplo: `var nivel = 1;` es un `int`.

### Bloque de texto
{: #bloque-de-texto }

Un `String` de varias líneas escrito entre `"""` y `"""`.
Ejemplo: El título de la pantalla de inicio en dos líneas.

### Operador
{: #operador }

Un símbolo que hace una operación con valores: `+`, `%`, `>`, `&&`, `+=`…
Ejemplo: `puntos % 10` da las unidades.

### Expresión
{: #expresion }

Una combinación de valores, variables y operadores que da un resultado.
Ejemplo: `vidas > 0 && puntos >= 100` da `true` o `false`.

### Precedencia
{: #precedencia }

El orden en que se calculan los operadores de una expresión. Los paréntesis lo cambian.
Ejemplo: `2 + 3 * 4` da 14; `(2 + 3) * 4` da 20.

### Operador ternario
{: #ternario }

`condición ? valor1 : valor2`: da el primer valor si la condición es verdadera y el segundo si no.
Ejemplo: `puntos >= 150 ? "ORO" : "PLATA"`

### Conversión implícita
{: #conversion-implicita }

Un cambio de tipo que Java hace solo porque no se pierde información.
Ejemplo: `double d = 3;` guarda `3.0`.

### Cast
{: #conversion-explicita }

Una conversión explícita: pides el cambio de tipo escribiendo el tipo entre paréntesis. Puede perder información.
Ejemplo: `(int) 75.9` da `75`.

### Biblioteca
{: #biblioteca }

El conjunto de clases que trae Java (o que añades a un proyecto) listas para usar.
Ejemplo: `Scanner`, `Random`, `LocalDate`.

### Clase envolvente
{: #clase-envolvente }

La clase que guarda un tipo primitivo como objeto y trae métodos útiles: `Integer`, `Double`, `Boolean`…
Ejemplo: `Integer.parseInt("12")` da el `int` 12.

### Parámetro
{: #parametro }

Una variable que recibe un dato cuando se llama a un método. El valor enviado se llama argumento.
Ejemplo: En `calcularPuntos(int enemigos)`, `enemigos` es el parámetro; en `calcularPuntos(3)`, 3 es el argumento.

### return
{: #return }

La instrucción que termina un método y devuelve su resultado.
Ejemplo: `return enemigos * 50;`

### Paso por valor
{: #paso-por-valor }

Java da a cada parámetro una copia del valor del argumento. Cambiar el parámetro no cambia la variable original.
Ejemplo: Después de `perderVida(vidas)`, `vidas` sigue valiendo 3 en `main`.

## Lección 01 · Introducción a Java
{: #leccion-01 }

### JDK
{: #jdk }

*Java Development Kit*: el kit que instalas para programar en Java. Trae la JVM, las bibliotecas y herramientas como `javac`, `java`, `javadoc` y `jar`.
Ejemplo: Instalas *Eclipse Temurin 21*, que es un JDK.

### JVM
{: #jvm }

*Java Virtual Machine*: la máquina virtual que ejecuta el bytecode. Hay una para cada sistema operativo.
Ejemplo: `java MisionMarte` pone en marcha la JVM para ejecutar `MisionMarte.class`.

### Bytecode
{: #bytecode }

Las instrucciones que produce `javac`, guardadas en archivos `.class`. No son para tu procesador, sino para la JVM.
Ejemplo: `javap -c MisionMarte` muestra instrucciones como `getstatic` o `invokevirtual`.

### LTS
{: #lts }

*Long-Term Support*: una versión de Java que recibe actualizaciones durante años. Java 21 es LTS.
Ejemplo: La ruta usa Java 21 porque es LTS.

### Variable de entorno
{: #variable-de-entorno }

Un dato con nombre que el sistema operativo guarda para los programas. `PATH` dice dónde buscar los comandos; `JAVA_HOME`, dónde está el JDK.
Ejemplo: Si `PATH` no incluye la carpeta `bin` del JDK, la terminal no encuentra `javac`.

### Terminal
{: #terminal }

La ventana donde escribes comandos: *cmd* o PowerShell en Windows; Terminal en Linux y macOS.
Ejemplo: En la terminal escribes `java -version`.

### Método main
{: #metodo-main }

El método por el que empieza a ejecutarse un programa Java. Se escribe siempre igual: `public static void main(String[] args)`.
Ejemplo: Al ejecutar `java MisionMarte`, Java busca el `main` de `MisionMarte`.

### Sentencia
{: #sentencia }

Una orden completa del programa. En Java termina en punto y coma.
Ejemplo: `System.out.println("*** ASTRO PIXEL ***");`

### Bloque
{: #bloque }

Un grupo de sentencias entre llaves `{ }`.
Ejemplo: El cuerpo de `main`, desde su `{` hasta su `}`.

### Compilar
{: #compilar }

Traducir el código fuente a bytecode. Lo hace `javac`, que además comprueba que el código está bien escrito.
Ejemplo: `javac MisionMarte.java` crea `MisionMarte.class`.

### Portabilidad
{: #portabilidad }

Poder ejecutar el mismo programa en sistemas distintos sin cambiarlo.
Ejemplo: El mismo `MisionMarte.class` funciona en Windows, Linux y macOS.

### Comentario
{: #comentario }

Texto para las personas que el compilador ignora. `//` comenta una línea y `/* ... */`, varias.
Ejemplo: `// Titulo que se ve al arrancar`

### Javadoc
{: #javadoc }

Un comentario de documentación, `/** ... */`, y la herramienta `javadoc`, que con esos comentarios crea páginas web.
Ejemplo: `javadoc -d doc MisionMarte.java` crea `doc/index.html`.

### Error de compilación
{: #error-de-compilacion }

Un error que detecta `javac` antes de ejecutar. Mientras no lo corrijas, no se crea el `.class`.
Ejemplo: `error: ';' expected` cuando falta un punto y coma.

### Error de ejecución
{: #error-de-ejecucion }

Un error que aparece con el programa en marcha y lo detiene. El código compiló bien.
Ejemplo: Dividir un entero entre 0.

### Excepción
{: #excepcion }

El aviso que lanza Java cuando algo va mal durante la ejecución. Si nadie lo atiende, el programa se detiene y muestra el mensaje.
Ejemplo: `java.lang.ArithmeticException: / by zero`

### IDE
{: #ide }

*Entorno integrado de desarrollo*: un programa para escribir, compilar, ejecutar y depurar código en un mismo sitio.
Ejemplo: IntelliJ IDEA y VS Code.

### Proyecto
{: #proyecto }

La carpeta que reúne el código de un programa y su configuración.
Ejemplo: El proyecto `arranque`, con su `pom.xml` y su carpeta `src`.

### Maven
{: #maven }

Una herramienta que organiza, compila y empaqueta proyectos Java. Se configura con el archivo `pom.xml`.
Ejemplo: `mvn compile` compila el proyecto y deja los `.class` en `target/classes`.

## Lección 03 · Estructuras de control
{: #leccion-03 }

### Estructura de selección
{: #seleccion }

Código que elige qué instrucciones ejecutar según una condición: `if`, `else if`, `else` y `switch`.
Ejemplo: Si el combustible baja de 20, se muestra `VACIO`.

### switch
{: #switch }

Estructura que compara un valor con varios casos y ejecuta el que coincide. Con `->` no necesita `break`; como expresión, devuelve un valor.
Ejemplo: `String zona = switch (nivel) { case 3 -> "Marte"; default -> "Desconocida"; };`

### Bucle
{: #bucle }

Estructura de repetición: repite un bloque mientras se cumpla una condición. En Java: `while`, `do-while`, `for` y `for-each`.
Ejemplo: `while (combustible >= 30) { ... }`

### Contador y acumulador
{: #acumulador }

Un contador suma 1 en cada vuelta de un bucle; un acumulador va sumando cantidades.
Ejemplo: `saltos++` cuenta; `total += puntos` acumula.

### Array
{: #array }

Una estructura que guarda varios valores del mismo tipo en posiciones numeradas desde 0. Su tamaño no cambia.
Ejemplo: `int[] puntuaciones = {120, 340, 90, 510};` y `puntuaciones[0]` vale 120.

### for-each
{: #for-each }

Bucle que recorre todos los valores de un array o una colección sin usar posiciones.
Ejemplo: `for (int p : puntuaciones) { total += p; }`

### Sentencias de salto
{: #salto }

Instrucciones que cambian el recorrido normal: `break` sale del bucle, `continue` salta a la siguiente vuelta y `return` sale del método.
Ejemplo: Con `continue` se salta el enemigo ya derrotado.

### try y catch
{: #try-catch }

Bloques para atender excepciones: el código del `try` se intenta y, si lanza la excepción indicada, se ejecuta el `catch`. `finally` se ejecuta siempre.
Ejemplo: Capturar `NumberFormatException` al convertir lo que escribe el jugador.

### Excepción comprobada
{: #excepcion-comprobada }

Una excepción que el compilador obliga a capturar o a declarar con `throws`. Hereda de `Exception` pero no de `RuntimeException`.
Ejemplo: `IOException` al leer un fichero.

### Excepción propia
{: #excepcion-propia }

Una clase de excepción creada para tu programa, que hereda de `Exception` o de `RuntimeException`.
Ejemplo: `CombustibleInsuficienteException`.

### throws
{: #throws }

Palabra de la cabecera de un método que declara qué excepciones comprobadas puede lanzar. No confundir con `throw`, que lanza una.
Ejemplo: `static int saltar(...) throws CombustibleInsuficienteException`

### Aserción
{: #asercion }

Una comprobación con `assert` de algo que debe ser cierto. Solo se ejecuta con `java -ea`; si falla, lanza `AssertionError`.
Ejemplo: `assert vidas >= 0 : "vidas negativas";`

### Depurador
{: #depurador }

Herramienta del IDE que ejecuta el programa paso a paso y muestra el valor de las variables.
Ejemplo: Parar en la línea del `if` y ver cuánto vale `puntos`.

### Punto de interrupción
{: #punto-de-interrupcion }

Una marca en una línea donde el depurador detiene el programa.
Ejemplo: El punto rojo junto a `total += p;`.

### Prueba unitaria
{: #prueba-unitaria }

Un método que comprueba automáticamente que otro método da el resultado esperado. En Java se escriben con JUnit.
Ejemplo: `assertEquals("ORO", Medallas.medalla(500));`

## Lección 04 · Organización de clases
{: #leccion-04 }

### Clase
{: #clase }

El molde que dice qué datos y qué acciones tiene un tipo de objeto.
Ejemplo: `class Nave { ... }` define que toda nave tiene nombre y vidas.

### Objeto
{: #objeto }

Una cosa concreta creada a partir de una clase con `new`.
Ejemplo: `new Nave("Rayo")` crea una nave; si escribes `new` dos veces, tienes dos naves.

### Estado
{: #estado }

Los valores que guarda un objeto en un momento dado.
Ejemplo: la nave Rayo tiene 2 vidas; la nave Cometa, 3.

### Constructor
{: #constructor }

El código que se ejecuta al crear un objeto y lo deja listo y válido. Se llama igual que la clase y no tiene tipo de retorno.
Ejemplo: `Nave(String nombre, int vidas) { ... }`.

### Sobrecarga
{: #sobrecarga }

Tener varios constructores o métodos con el mismo nombre y distintos parámetros.
Ejemplo: `Nave(String nombre)` y `Nave(String nombre, int vidas)`; el primero llama al segundo con `this(nombre, 3)`.

### Método
{: #metodo }

Una acción que puede hacer un objeto o una clase.
Ejemplo: `rayo.recibirImpacto()` resta una vida a la nave Rayo.

### Getter
{: #getter }

Método que devuelve el valor de un campo privado sin dejar cambiarlo. Se llama `get` + el nombre del campo; si el campo es `boolean`, `is` + el nombre.
Ejemplo: `getVidas()`, `isDestruida()`.

### Setter
{: #setter }

Método que cambia el valor de un campo privado **solo si el nuevo valor es válido**. Se llama `set` + el nombre del campo.
Ejemplo: `setNombre("Rayo X")` cambia el nombre; `setNombre("   ")` lanza `IllegalArgumentException`.

### Encapsulación
{: #encapsulacion }

Proteger los datos de un objeto (`private`) para que solo cambien mediante sus métodos, que comprueban las reglas.
Ejemplo: la nave no tiene `setVidas`; las vidas solo cambian con `recibirImpacto()` y `ganarVida()`, que respetan los límites.

### Constante
{: #constante }

Un valor que nunca cambia y es **uno solo para toda la clase**. Se declara `static final` y se escribe en mayúsculas.
Ejemplo: `public static final int MAX_VIDAS = 9;`

### Atributo final
{: #atributo-final }

Un atributo que cada objeto recibe **una sola vez**, en el constructor, y que después no puede cambiar. A diferencia de una constante, no es `static`: cada objeto tiene su propio valor.
Ejemplo: `private final int impacto;` en `Arma`. Si intentas cambiarlo en un método, el compilador da el error `cannot assign a value to final variable impacto`.

### Objeto inmutable
{: #inmutable }

Un objeto cuyos datos no cambian después de crearlo: todos sus atributos son `final` y no tiene setters.
Ejemplo: un `Arma`. Para tener un arma más potente, se crea otra con `new`.

### toString
{: #tostring }

Método que devuelve un texto que describe el objeto. `println` lo usa automáticamente.
Ejemplo: `System.out.println(arma)` muestra `LASER (10 de impacto)`.

### equals
{: #equals }

Método que decide si dos objetos tienen los mismos datos. `==` solo comprueba si son el mismo objeto.
Ejemplo: dos `new Arma("LASER", 10)` son distintos con `==`, pero iguales con `equals`.

### hashCode
{: #hashcode }

Número que resume los datos de un objeto. Si `equals` dice que dos objetos son iguales, su `hashCode` debe coincidir. Lo usan colecciones como `HashSet`.
Ejemplo: `Objects.hash(nombre, impacto)`.

### @Override
{: #override }

Anotación que indica que un método sustituye a uno de la clase madre. El compilador comprueba que de verdad lo sustituye.
Ejemplo: `@Override public String toString() { ... }`.

### Herencia
{: #herencia }

Crear una clase hija que **es un** tipo especial de otra (la madre o superclase). Se escribe con `extends`; el constructor de la hija llama al de la madre con `super(...)`.
Ejemplo: `class EnemigoBlindado extends Enemigo`.

### Referencia
{: #referencia }

Lo que guarda una variable de tipo objeto: no el objeto, sino la dirección para llegar a él. Dos variables pueden apuntar al mismo objeto.
Ejemplo: después de `Nave copia = jugador1;`, `copia` y `jugador1` son la misma nave.

### protected
{: #protected }

Nivel de acceso intermedio: un miembro `protected` lo ven su clase, las clases de su paquete y las clases hijas, aunque estén en otro paquete.
Ejemplo: un método que solo deben usar las subclases de `Enemigo`.

### Paquete
{: #paquete }

Un grupo de clases con nombre, que coincide con una carpeta.
Ejemplo: `package arcade.modelo;` en un archivo de la carpeta `src/arcade/modelo/`.

### static
{: #static }

Un campo o método `static` pertenece a la clase, no a cada objeto. Hay uno solo para todos.
Ejemplo: `Marcador.formatear(150)` no necesita ningún marcador concreto.

### Composición
{: #composicion }

Cuando un objeto tiene otro objeto como parte suya. Es una relación «tiene un».
Ejemplo: una `Nave` tiene un `Arma`.

### Delegar
{: #delegacion }

Encargar una tarea a otro objeto en lugar de hacerla uno mismo.
Ejemplo: para describir su disparo, la nave usa el `toString()` de su arma.

### JAR
{: #jar }

Un archivo que empaqueta clases compiladas para usarlas en otros proyectos. Viene de *Java ARchive*.
Ejemplo: `arcade-modelo.jar` contiene `Nave.class` y `Arma.class`, como un cartucho.

### Classpath
{: #classpath }

La lista de carpetas y JAR donde Java busca las clases. Se indica con `-cp`.
Ejemplo: `java -cp arcade-modelo.jar:arcade-app/out arcade.app.MisionMarte`. En Windows se separa con `;`.

## Lección 05 · Entrada y salida
{: #leccion-05 }

### Flujo
{: #flujo }

Un canal por el que entran o salen datos. Los flujos estándar son `System.in` (teclado), `System.out` (salida) y `System.err` (errores).
Ejemplo: `System.err.println("Aviso")` escribe en el flujo de errores.

### Especificador de formato
{: #especificador-de-formato }

Un hueco en el texto de `printf` o `String.format` que indica cómo mostrar un dato.
Ejemplo: `%06d` muestra 1250 como `001250`.

### Fichero
{: #fichero }

Datos guardados en el disco con un nombre. Siguen ahí cuando el programa termina.
Ejemplo: `records.txt` con los récords del juego.

### Path
{: #path }

La clase que representa la ruta de un fichero o una carpeta.
Ejemplo: `Path.of("partidas").resolve("piloto.txt")`

### Acceso secuencial
{: #acceso-secuencial }

Leer o escribir un fichero en orden, del principio al final.
Ejemplo: Leer `records.txt` línea a línea con `readLine()`.

### Fichero binario
{: #fichero-binario }

Un fichero que guarda los datos en bytes, tal como están en memoria, y no como texto.
Ejemplo: `partida.dat`, escrito con `DataOutputStream`.

### Acceso aleatorio
{: #acceso-aleatorio }

Leer o escribir en cualquier posición de un fichero saltando directamente a ella.
Ejemplo: `seek(8)` y `readInt()` con `RandomAccessFile`.

### Serializar
{: #serializar }

Convertir un objeto en bytes para guardarlo o enviarlo. La clase debe implementar `Serializable`.
Ejemplo: `out.writeObject(partida)`.

### Interfaz gráfica
{: #interfaz-grafica }

La parte de un programa que el usuario ve y maneja con ventanas, botones y campos, en lugar de la consola.
Ejemplo: La ventana del hangar hecha con JavaFX.

### FXML
{: #fxml }

Un fichero XML que describe una vista de JavaFX. Se puede diseñar con Scene Builder.
Ejemplo: `hangar.fxml`.

### Evento
{: #evento }

Algo que hace el usuario y a lo que el programa puede responder, como pulsar un botón.
Ejemplo: El clic en Crear nave.

### Controlador de eventos
{: #controlador-de-eventos }

El método que se ejecuta cuando ocurre un evento. En FXML se conecta con `onAction="#metodo"`.
Ejemplo: `crearNave(ActionEvent evento)`.

## Lección 06 · Colecciones y tipos avanzados
{: #leccion-06 }

### Matriz
{: #matriz }

Un array de arrays, con filas y columnas. Cada casilla se indica con dos índices.
Ejemplo: `int[][] mapa = new int[3][4];` y `mapa[1][2]`.

### Arrays
{: #arrays }

Clase del JDK con métodos estáticos para arrays: `toString`, `sort`, `binarySearch`, `fill`, `copyOf`…
Ejemplo: `Arrays.sort(puntos);`

### Colección
{: #coleccion }

Un objeto que guarda un grupo de elementos: listas, conjuntos, mapas, colas…
Ejemplo: `List`, `Set`, `Map`, `Deque`.

### Lista
{: #lista }

Colección ordenada por posición que admite repetidos y cambia de tamaño. La clase habitual es `ArrayList`.
Ejemplo: `List<String> escuadron = new ArrayList<>();`

### Iterador
{: #iterador }

Objeto que recorre una colección elemento a elemento con `hasNext()` y `next()`, y puede borrar con `remove()`.
Ejemplo: `Iterator<String> it = escuadron.iterator();`

### Set
{: #set }

Colección que no admite elementos repetidos.
Ejemplo: `new TreeSet<>(List.of("Marte", "Luna", "Marte"))` guarda 2 zonas.

### Map
{: #map }

Colección de parejas clave-valor. Cada clave aparece una sola vez y se usa para buscar su valor.
Ejemplo: `records.put("Rayo", 1250);` y `records.get("Rayo")`.

### Genérico
{: #generico }

Clase o método con un parámetro de tipo, como `T`, que se decide al usarlo.
Ejemplo: `class Caja<T>` y `Caja<String>`.

### enum
{: #enum }

Tipo con un conjunto fijo de valores con nombre. Puede tener atributos y métodos.
Ejemplo: `enum Zona { ORBITA, ASTEROIDES, MARTE }`

### record
{: #record }

Clase de datos inmutable: Java crea el constructor, los métodos de acceso, `equals`, `hashCode` y `toString`.
Ejemplo: `record Piloto(String nombre, int puntos) { }`

### Lambda
{: #lambda }

Un trozo de código que se pasa como dato, con la forma `parámetros -> resultado`.
Ejemplo: `p -> p.puntos() > 900`

### Referencia a método
{: #referencia-a-metodo }

Forma corta de una lambda que solo llama a un método.
Ejemplo: `Piloto::nombre` equivale a `p -> p.nombre()`.

### Stream
{: #stream }

Secuencia de elementos que se procesa con una cadena de operaciones sin cambiar la colección original.
Ejemplo: `partidas.stream().filter(...).toList()`

### Operación agregada
{: #operacion-agregada }

Una operación que actúa sobre todos los elementos de un stream: filtrar, transformar, ordenar, sumar, agrupar…
Ejemplo: `mapToInt(Partida::puntos).sum()`

### Optional
{: #optional }

Un objeto que puede contener un valor o estar vacío. Evita trabajar con `null`.
Ejemplo: `max(...).map(Partida::piloto).orElse("nadie")`

### Expresión regular
{: #expresion-regular }

Un patrón que describe un conjunto de textos. Sirve para validar, buscar y partir.
Ejemplo: `[A-Z]{2}-\d{4}` describe `AP-2027`.

### Formato de intercambio
{: #formato-de-intercambio }

Un formato de texto que entienden programas distintos para compartir datos: CSV, XML, JSON…
Ejemplo: `hangar.xml` y `hangar.json`.

### DOM
{: #dom }

*Document Object Model*: representa un XML como un árbol de elementos que se puede recorrer y modificar. Está en el JDK.
Ejemplo: `doc.getElementsByTagName("nave")`

## Lección 07 · Herencia e interfaces
{: #leccion-07 }

### Jerarquía de clases
{: #jerarquia }

Conjunto de clases relacionadas por herencia, de la más general a las más concretas.
Ejemplo: `Object` → `Enemigo` → `Dron`, `Tanque`.

### Superclase
{: #superclase }

La clase de la que hereda otra. También se llama clase madre o clase base.
Ejemplo: `Enemigo` es la superclase de `Dron`.

### Subclase
{: #subclase }

La clase que hereda de otra con `extends`. También se llama clase hija o derivada.
Ejemplo: `class Dron extends Enemigo`

### super
{: #super }

Palabra que se refiere a la superclase: `super(...)` llama a su constructor y `super.metodo()`, a su versión de un método.
Ejemplo: `super(nombre, 20);` en el constructor de `Dron`.

### Sobrescritura
{: #sobrescritura }

Escribir en una subclase un método con la misma firma que uno de la madre, para cambiar lo que hace.
Ejemplo: `@Override String atacar()` en `Dron`.

### Polimorfismo
{: #polimorfismo }

Capacidad de tratar objetos de clases distintas con el tipo de su superclase o interfaz; cada uno responde con su propio método.
Ejemplo: `for (Enemigo e : oleada) e.atacar();`

### Clase abstracta
{: #abstract }

Clase marcada con `abstract` que no se puede instanciar. Puede tener métodos abstractos, sin cuerpo, que las hijas deben escribir.
Ejemplo: `abstract class Enemigo { abstract int puntos(); }`

### final
{: #final }

En una clase, impide que tenga subclases; en un método, que se sobrescriba; en un atributo, que cambie (lección 04).
Ejemplo: `final class Jefe`

### Clase sellada
{: #sealed }

Clase o interfaz marcada con `sealed` que indica con `permits` qué clases pueden heredar de ella (Java 17).
Ejemplo: `sealed class Enemigo permits Dron, Jefe`

### Interfaz
{: #interfaz }

Un contrato con los métodos que debe tener una clase. Puede incluir métodos `default` y `static` y constantes.
Ejemplo: `interface Disparable { int potencia(); }`

### implements
{: #implements }

Palabra con la que una clase se compromete a cumplir una o varias interfaces.
Ejemplo: `class Nave implements Disparable, Reparable`

### Patrón
{: #patron }

Una forma de comprobar el tipo de un objeto y extraer sus datos a la vez, en `instanceof` o en un `case`.
Ejemplo: `case Vida(int cantidad) when cantidad > 1 -> ...`

### {@inheritDoc}
{: #inheritdoc }

Etiqueta de Javadoc que copia la descripción del método de la superclase o interfaz que se sobrescribe.
Ejemplo: `/** {@inheritDoc} Un dron siempre da 50. */`

## Lección 08 · Persistencia en Base de Datos
{: #leccion-08 }

### Base de datos relacional
{: #base-de-datos-relacional }

Base de datos que guarda la información en tablas relacionadas entre sí mediante claves. Se maneja con SQL.
Ejemplo: SQLite, MySQL, PostgreSQL.

### Clave primaria
{: #clave-primaria }

Columna (o columnas) que identifica cada fila de una tabla sin repetirse.
Ejemplo: `id INTEGER PRIMARY KEY AUTOINCREMENT` en `piloto`.

### Clave ajena
{: #clave-ajena }

Columna que guarda la clave primaria de otra tabla para relacionarlas.
Ejemplo: `partida.piloto_id` apunta a `piloto.id`.

### SQL
{: #sql }

Lenguaje para crear tablas y guardar, consultar, modificar y borrar datos en una base de datos relacional.
Ejemplo: `SELECT nombre FROM piloto WHERE vidas > 2;`

### CRUD
{: #crud }

Las cuatro operaciones básicas con datos: crear (`INSERT`), leer (`SELECT`), actualizar (`UPDATE`) y borrar (`DELETE`).
Ejemplo: Un DAO suele ofrecer las cuatro.

### JDBC
{: #jdbc }

*Java Database Connectivity*: la API del JDK (`java.sql`) para conectarse a bases de datos relacionales.
Ejemplo: `Connection`, `PreparedStatement`, `ResultSet`.

### Driver
{: #driver }

Librería que implementa JDBC para un gestor concreto.
Ejemplo: `org.xerial:sqlite-jdbc` para SQLite.

### PreparedStatement
{: #preparedstatement }

Sentencia SQL con parámetros `?` que se rellenan con `setInt`, `setString`… Evita la inyección SQL.
Ejemplo: `INSERT INTO piloto (nombre, vidas) VALUES (?, ?)`

### ResultSet
{: #resultset }

El resultado de una consulta: un cursor que recorre las filas con `next()`.
Ejemplo: `while (rs.next()) { rs.getString("nombre"); }`

### Inyección SQL
{: #inyeccion-sql }

Ataque que consiste en meter código SQL en un dato para cambiar la consulta. Se evita con `PreparedStatement`.
Ejemplo: El nombre `x' OR '1'='1` cuenta todos los pilotos si se concatena.

### Restricción
{: #restriccion }

Regla de la base de datos que deben cumplir los datos: `NOT NULL`, `UNIQUE`, `CHECK`, `PRIMARY KEY`, `REFERENCES`.
Ejemplo: `CHECK (vidas BETWEEN 1 AND 9)`

### DAO
{: #dao }

*Data Access Object*: clase que reúne el acceso a los datos de una entidad y oculta el SQL al resto del programa.
Ejemplo: `PilotoDao` y `JdbcPilotoDao`.

### Transacción
{: #transaccion }

Grupo de cambios que se hacen todos o ninguno. Se confirma con `commit` y se deshace con `rollback`.
Ejemplo: Pasar vidas de un piloto a otro.
## Lección 09 · Persistencia y consultas avanzadas
{: #leccion-09 }

### Base de datos orientada a objetos
{: #base-de-datos-orientada-a-objetos }

Base de datos que guarda los objetos con sus atributos y relaciones, sin convertirlos en tablas.
Ejemplo: ObjectDB guarda un `Piloto` con sus partidas.

### Desajuste objeto-relacional
{: #desajuste }

La diferencia entre trabajar con objetos relacionados en Java y guardar filas en tablas, que obliga a traducir unos en otras.
Ejemplo: Un piloto con su lista de partidas se convierte en filas de dos tablas.

### JPA
{: #jpa }

*Jakarta Persistence*: la API estándar de Java para guardar objetos. La usan ObjectDB, Hibernate y otros.
Ejemplo: `@Entity`, `EntityManager`, JPQL.

### EntityManagerFactory
{: #entitymanagerfactory }

Objeto que representa la base de datos abierta y crea los `EntityManager`. Se crea una vez y se cierra al final.
Ejemplo: `Persistence.createEntityManagerFactory("objectdb:hangar.odb")`

### EntityManager
{: #entitymanager }

Objeto con el que se guardan, buscan, actualizan y borran entidades. Se usa para una tarea y se cierra.
Ejemplo: `em.persist(rayo);`

### Entidad
{: #entidad }

Clase cuyos objetos se guardan en la base de datos. Se marca con `@Entity` y tiene un `@Id`.
Ejemplo: `@Entity public class Piloto`

### JPQL
{: #jpql }

Lenguaje de consultas de JPA. Se parece a SQL, pero usa clases y atributos.
Ejemplo: `SELECT p FROM Piloto p WHERE p.vidas >= :minimo`

### Entidad gestionada
{: #entidad-gestionada }

Objeto que vigila un `EntityManager`: sus cambios dentro de una transacción se guardan solos al hacer `commit`.
Ejemplo: `cometa.setVidas(4)` y `commit()`.

### @Embeddable
{: #embeddable }

Anotación de una clase cuyos objetos se guardan dentro de una entidad, sin id propio.
Ejemplo: `@Embeddable public class Coordenadas`

### Relación
{: #relacion }

Unión entre entidades: uno a uno, uno a muchos, muchos a uno o muchos a muchos.
Ejemplo: `@OneToMany` en `Piloto` y `@ManyToOne` en `Partida`.

### Cascada
{: #cascada }

Opción de una relación que aplica a los objetos relacionados las mismas operaciones (guardar, borrar…).
Ejemplo: `cascade = CascadeType.ALL`

### Persistencia
{: #persistencia }

Capacidad de los datos de sobrevivir al programa que los creó.
Ejemplo: Rayo sigue en `hangar.odb` al volver a ejecutar.

