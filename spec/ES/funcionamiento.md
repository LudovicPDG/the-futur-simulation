🌐 **Idioma:** [English](../EN/functioning.md) · [Français](../FR/fonctionnement.md) · **Español** · [Deutsch](../DE/funktionsweise.md)

---

# Funcionamiento

La simulación se compone de **hechos** y **vínculos**:

- un **hecho** es una cosa del mundo: una persona, una organización, un evento, una acción…
- un **vínculo** conecta hechos entre sí y describe cómo uno influye en otro.

Por tanto, la simulación se representa como un grafo: los hechos son los vértices y los vínculos son las aristas entre ellos.

Cuatro mecanismos hacen funcionar el conjunto:

1. [El Genio](#el-genio) crea y estima los elementos.
2. [La máquina del tiempo](#la-máquina-del-tiempo) cambia la época simulada.
3. [Los hechos](#los-hechos) tienen tipos predefinidos, que heredan unos de otros.
4. [Los vínculos](#los-vínculos) propagan la influencia de un hecho a otro.

Por último, [todo puede ser refutado](#el-sistema-de-pruebas) gracias a las pruebas.

---

## El Genio

El Genio es la IA de la simulación. El usuario le habla en lenguaje natural, por ejemplo «crea tal organización» o «añade tal prueba».

Sirve para construir el mundo sin que el usuario tenga que rellenarlo todo a mano:

- crea los hechos (personas, organizaciones, eventos, acciones…);
- para una persona o una organización real, intenta encontrar información fiable;
- estima los valores iniciales: fechas, cantidades, probabilidades;
- crea los vínculos entre los hechos;
- evalúa las pruebas: su credibilidad y su impacto.

La IA es cara: el Genio solo interviene cuando se crea o se modifica un elemento. Después, la simulación calcula las consecuencias por sí sola.

---

## La máquina del tiempo

En esta simulación se puede cambiar la época modelada gracias a un elemento llamado la máquina del tiempo. Para ello basta con deslizar la barra de desplazamiento de la máquina del tiempo, a la derecha de la pantalla, o cambiar manualmente la fecha situada encima de este elemento. Esto modifica ciertas variables de la simulación, ya que la mayoría de los valores numéricos son funciones que toman como argumento una variable t, que describe la evolución del elemento a lo largo del tiempo. La máquina del tiempo modifica, por tanto, el argumento t de las distintas funciones.

---

## Los hechos

Los hechos son el elemento básico de la simulación: un tipo genérico que puede representar cualquier tipo de cosa.
Ya existen algunos tipos de hechos en la simulación. Cada uno tiene campos propios, y algunos tipos **heredan** de otro: toman todo lo que contiene su padre y luego añaden sus particularidades.

```
Hecho
├─ Acción
├─ Recurso material
├─ Personaje
│  ├─ Persona
│  └─ Organización
│     └─ Grupo de interés
└─ Evento
   ├─ Evolución
   └─ Clasificación
```

### Hecho

Es la base de todo. Todos los demás tipos heredan de él. Un hecho tiene:

- un **nombre** y una **descripción**;
- un **tipo**;
- **información libre** adicional;
- una **existencia**: la probabilidad, en cada fecha, de que el hecho exista realmente. Es cercana a 0 antes de su inicio, alta durante y vuelve a 0 después de su fin. Un hecho inventado o ficticio se mantiene en un valor muy bajo;
- una **originalidad**: ¿es una copia de algo existente? Evita que se repita lo mismo para pesar más;
- un **impacto**: el efecto medio del hecho sobre cada personaje al que afecta;
- un **número de personas impactadas**.

Un hecho sin ningún otro tipo es, por tanto, la afirmación más general, por ejemplo «hay 8 000 millones de humanos».

### Personaje

Un personaje es un hecho que puede actuar. Hereda de Hecho y añade:

- **dinero** poseído o controlado;
- **poderes**: lo que es capaz de hacer;
- **voluntades**: lo que quiere hacer u obtener;
- una **satisfacción**: la parte de sus voluntades que se cumplen.

Un personaje puede ser de tres tipos:

- **Persona**: un individuo. Su existencia va desde su nacimiento hasta su muerte.
- **Organización**: empresa, asociación, Estado, partido… Sustituye la satisfacción por la **satisfacción media de sus miembros** y añade el **número de personas** que la componen. Su existencia va desde su fundación hasta su disolución.
- **Grupo de interés**: una organización cuyos miembros comparten una misma voluntad (ecologistas, conservadores…). Hereda todo lo que tiene una organización. Permite vincular un evento o una acción a todo un grupo en lugar de a millones de personas una por una, o a varios grupos.

### Evento

Un evento es un hecho que puede ocurrir. Hereda de Hecho, y su existencia pasa a ser la probabilidad de que tenga lugar. Existen dos variantes:

- **Evolución**: una curva que describe una magnitud a lo largo del tiempo (emisiones de CO₂, precio del petróleo…), con una unidad y un margen de incertidumbre.
- **Clasificación**: una lista de elementos con un valor (resultado de unas elecciones, campeonato…).

### Acción

Una acción es un hecho realizado por uno o varios personajes. Hereda de Hecho y describe lo que hace falta para actuar:

- los **recursos materiales** utilizados y los necesarios;
- el **dinero** utilizado y el dinero necesario;
- los **humanos** movilizados y los necesarios.

### Recurso material

Un objeto, una materia o una máquina. Hereda de Hecho y añade su **número de unidades**, su **valor financiero** y lo que permite hacer.

---

## Los vínculos

Un vínculo conecta dos hechos, de cualquier tipo, y describe cómo una característica de uno influye en una característica del otro. Por ejemplo, «cuanto más desempleo, más baja la satisfacción de un grupo».

Los hechos vinculados forman un grafo: modificar un hecho modifica los que están ligados a él, y así sucesivamente, paso a paso.

Un vínculo también tiene una existencia, una originalidad y un impacto, como un hecho. Está compuesto por **elementos**, cada uno de los cuales describe cómo una característica de un hecho A influye en una característica de un hecho B. Un elemento puede actuar en un sentido, en el otro o en ambos. Como los valores de un hecho, todos los elementos de un vínculo pueden ser refutados mediante pruebas.

Cada elemento de un vínculo posee una **veracidad**, una **incertidumbre** (alta y baja) y una **originalidad**, como la mayoría de los valores de un hecho. Posee además un valor propio, la **fuerza**, que describe la intensidad de la influencia ejercida por el vínculo.

Para saber cómo un vínculo modifica un hecho, [haga clic aquí](./operacion.md#vínculo).

---

## Sistema de pruebas y valor

### Valor

En esta simulación, cada valor posee parámetros de valor, que son: la incertidumbre y la veracidad.

Además, cada valor posee un impacto, compuesto por dos valores (el impacto medio y el número de personas impactadas). Esto describe hasta qué punto este valor impacta en los demás valores. Si quieres saber más sobre el impacto, [haz clic aquí](#impacto-y-puntuación-global).

Los valores numéricos y las funciones tienen dos tipos de veracidad: la veracidad por debajo y la veracidad por encima.

Los valores que forman parte de una tabla poseen dos parámetros de valor más: la originalidad y la pertinencia.

Para qué sirven en detalle estos parámetros de valor:

- **veracidad**: hasta qué punto el Genio considera que este valor es veraz;
- **incertidumbre**: describe hasta qué punto las personas están inseguras respecto a este valor;
- **pertinencia**: hasta qué punto este valor es pertinente respecto al hecho. Una prueba puede ser veraz pero impertinente;
- **originalidad**: hasta qué punto la prueba es original y aporta algo nuevo. Esto evita duplicados y spam.

### El sistema de pruebas

Nada se considera una verdad: **todo elemento puede ser refutado**, ya sea un hecho, un vínculo o un valor concreto.

Para ello se añade una **prueba**: un argumento que propone otro valor. Una prueba contiene:

- lo que refuta y el valor que propone;
- **fuentes**;
- cómo **verificarla** y cómo **refutarla**;
- sus propias puntuaciones: veracidad, incertidumbre, pertinencia y originalidad.

Para los valores sobre los que no se puede hacer una operación matemática, como los valores de texto o las tablas, se retiene el valor de la prueba que tiene la mejor puntuación, calculada a partir de su veracidad y su pertinencia. [Esta operación se detalla aquí](./operacion.md#texto-y-tabla).

Para los valores numéricos y las funciones, simplemente se hace la media ponderada de todos los valores propuestos. El peso de cada prueba se calcula a partir de su veracidad, su originalidad y su pertinencia. Una prueba con alguna de estas puntuaciones demasiado baja se ignora, para impedir que alguien ahogue un hecho bajo múltiples pruebas pequeñas sin valor, o lo falsee con datos aberrantes. [Esta operación se detalla aquí](./operacion.md#valor-numérico-y-función).

Para los booleanos no se hace media: cada prueba vota «verdadero» o «falso» con su peso (calculado como arriba), y gana el bando que pesa más. [Esta operación se detalla aquí](./operacion.md#booleano).

### Las subpruebas

Una prueba puede ser refutada a su vez por una **subprueba**. Una subprueba funciona como una prueba, con dos diferencias:

- solo puede modificar los valores propios de la prueba refutada (su nombre, su descripción, sus fuentes, sus puntuaciones, etc.), pero no el valor que propone;
- la prueba original se copia entre sus subpruebas para que también se cuente en el resultado. Esta copia no se puede modificar.

## Impacto y puntuación global

---

← [Anterior: Presentación](./presentacion.md) · [Siguiente: Sistema de pruebas](./operacion.md) →

| 📖 **Índice** |
| :--- |
| [Presentación](./presentacion.md) |
| ▶ **Funcionamiento** |
| [Sistema de pruebas](./operacion.md) |
| [Programación](./programacion.md) |
| [Estructura](./structure.md) |
