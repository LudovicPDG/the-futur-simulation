🌐 **Idioma:** [English](../EN/functioning.md) · [Français](../FR/fonctionnement.md) · **Español** · [Deutsch](../DE/funktionsweise.md)

---

# Funcionamiento

La simulación se compone de **hechos**, cuyos valores pueden depender unos de otros gracias a las **influencias**:

- un **hecho** es una cosa del mundo: una persona, una organización, un evento, una acción…
- una **influencia** indica que un valor depende de otro valor, del mismo hecho o de otro hecho.

Por tanto, la simulación se representa como un grafo: los hechos son los vértices y las influencias entre sus valores son las aristas.

Cuatro mecanismos hacen funcionar el conjunto:

1. [El Genio](#el-genio) crea y estima los elementos.
2. [La máquina del tiempo](#la-máquina-del-tiempo) cambia la época simulada.
3. [Los hechos](#los-hechos) tienen tipos predefinidos, que heredan unos de otros.
4. [Las influencias](#las-influencias) propagan los cambios de un valor a otro.

Por último, [todo puede ser refutado](#el-sistema-de-pruebas) gracias a las pruebas.

---

## El Genio

El Genio es la IA de la simulación. El usuario le habla en lenguaje natural, por ejemplo «crea tal organización» o «añade tal prueba».

Sirve para construir el mundo sin que el usuario tenga que rellenarlo todo a mano:

- crea los hechos (personas, organizaciones, eventos, acciones…);
- para una persona o una organización real, intenta encontrar información fiable;
- estima los valores iniciales: fechas, cantidades, probabilidades;
- declara las influencias entre los valores;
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

## Las influencias

Una influencia indica que un valor depende de otro, pertenezca al mismo hecho o a otro. Por ejemplo, «cuanto más desempleo, más baja la satisfacción de un grupo»: la satisfacción del grupo toma el desempleo como influencia.

Los valores así conectados forman un grafo: modificar un valor modifica los que dependen de él, y así sucesivamente, paso a paso. Dos valores también pueden [influirse mutuamente](./operacion.md#bucles-de-influencias).

Las influencias se declaran en las [pruebas](#el-sistema-de-pruebas) de un valor y, por tanto, pueden ser refutadas por otras pruebas. Para saber cómo declararlas, [haz clic aquí](#declaración-de-las-influencias); para saber cómo actúan sobre un valor, [haz clic aquí](./operacion.md#influencia).

---

## Sistema de pruebas y valor

### Valor

En esta simulación, cada valor posee parámetros de valor, que son: la incertidumbre y la veracidad.

Además, cada valor posee un impacto, compuesto por dos valores (el impacto medio y el número de personas impactadas). Esto describe hasta qué punto este valor impacta en los demás valores. Si quieres saber más sobre el impacto, [haz clic aquí](#impacto-y-puntuación-global).

Los valores numéricos y las funciones tienen dos tipos de incertidumbre: la incertidumbre baja y la incertidumbre alta.

Los valores que forman parte de una tabla poseen dos parámetros de valor más: la originalidad y la pertinencia.

Para qué sirven en detalle estos parámetros de valor:

- **veracidad**: hasta qué punto el Genio considera que este valor es veraz;
- **incertidumbre**: describe hasta qué punto las personas están inseguras respecto a este valor;
- **pertinencia**: hasta qué punto este valor es pertinente respecto al hecho. Una prueba puede ser veraz pero impertinente;
- **originalidad**: hasta qué punto la prueba es original y aporta algo nuevo. Esto evita duplicados y spam.

Existen distintos tipos de valor: los valores de texto y los valores numéricos (número, función, booleano).

Los parámetros de valor son siempre funciones que toman como parámetro $t$ (el tiempo).

La mayoría de los valores numéricos son funciones que toman como parámetro al menos $t$, que corresponde al tiempo en la simulación. Además, pueden tomar otros parámetros, relacionados o no con otros valores de la simulación, [como se explica más abajo](#sistema-de-influencias-de-las-pruebas).

Como es difícil crear a mano una función que corresponda a la evolución real de un valor, el usuario puede hacer que se cree colocando varios puntos (llamados **puntos de interpolación**). Después, una **función de interpolación** une esos puntos [como se detalla aquí](./operacion.md#interpolación-y-punto-de-interpolación). Para la parte de la curva anterior al primer punto y posterior al último, se utilizan **funciones de extrapolación** que prolongan la curva.

Para los valores que toman, además de $t$, parámetros relativos a otros valores, los puntos simples pueden sustituirse por **funciones** (puntos de interpolación con valor funcional) que describen la influencia de cada elemento en un instante $t$ dado. Como con los puntos simples, una función de interpolación traza después una curva que, en cada uno de esos instantes, es igual a la función correspondiente. [Esto se describe con más detalle aquí](./operacion.md#punto-de-interpolación-con-valor-funcional).

### El sistema de pruebas

Nada se considera una verdad: **todo elemento puede ser refutado**, ya sea un hecho, una influencia o un valor concreto.

Cada valor nace con una **prueba original**: la primera propuesta, con sus fuentes, sus puntuaciones y sus posibles influencias.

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
- la prueba refutada se copia entre sus subpruebas para que también se cuente en el resultado. Esta copia no se puede modificar.

### Sistema de influencias de las pruebas

#### Papel de las influencias

El papel de las influencias en una prueba es permitir que su valor esté influido por otros valores de la simulación. Estas influencias pueden provenir de valores pertenecientes al mismo hecho o de valores de otros hechos.

Para que las distintas funciones de influencia sean más legibles, también se pueden añadir variables no vinculadas a la simulación e incógnitas, [como se describe más abajo](#declaración-de-las-influencias).

No obstante, una prueba no está obligada a tener muchas influencias: puede tomar solo $t$ como parámetro y no tener ninguna.

Cuando una prueba tiene influencias, su valor evoluciona automáticamente en función de los cambios de estas.

Los valores que dependen de influencias además del tiempo suelen tener una veracidad menor, porque es difícil determinar las influencias reales de un valor. Pero esto permite explicar al Genio por qué se piensa lo que se piensa.

#### Declaración de las influencias

Cada prueba puede declarar los elementos que influyen en su valor. Puede utilizar tres tipos de elementos:

- **Valores vinculados**: valores pertenecientes al hecho del valor o a otros elementos de la simulación. Cuando cambian, el valor cambia también.

- **Variables independientes**: variables declaradas dentro del valor, que no corresponden a ningún valor existente de la simulación. Una variable independiente sirve para que las funciones de influencia sean más legibles. Posee su propio valor, que solo toma $t$ como parámetro, así como su propia veracidad, su propia incertidumbre (alta y baja), su propia pertinencia y su propia originalidad, que también son funciones definidas solo con $t$. Como con los demás valores, el usuario fija el valor y la incertidumbre, y el Genio asigna la veracidad, la originalidad y la pertinencia. No posee su propio sistema de pruebas: está incorporada directamente en el valor. Se puede modificar mediante el sistema de pruebas del valor.

- **Incógnitas**: variables cuya naturaleza u origen se desconoce, pero de las que se sabe que influyen en el resultado final. Funcionan como las variables independientes. Las incógnitas permiten tener en cuenta factores no identificados o fenómenos que el modelo todavía no sabe explicar.

Las funciones que relacionan las influencias no forman una expresión aparte: son los [puntos de interpolación con valor funcional](./operacion.md#punto-de-interpolación-con-valor-funcional) del valor. En la fecha de cada punto, una función de las influencias, por ejemplo $f_{2030}(a, b, c)$, da el valor. Se muestra bajo ese punto, en la curva del valor.

Un botón **Influencia** muestra la lista de las influencias del valor, ordenadas según estos tres tipos. Cuando el valor es una evolución, este botón está en su función, encima de la curva, tanto para el valor como para el **valor deseado** de una prueba. En caso contrario, está en los parámetros de valor. Cada influencia muestra su [valor de Shapley y su porcentaje de influencia](./operacion.md#acción-de-las-influencias-sobre-los-parámetros-de-valor) en la fecha de la máquina del tiempo, con una función que muestra la evolución de estos dos valores. Un valor vinculado muestra también su propio valor, su incertidumbre alta y baja, su veracidad, su relevancia y su originalidad. Un valor sin influencias no tiene este botón.

> [!IMPORTANT]
> Si un valor toma influencias, no puede tener un término constante. Si aun así quiere uno o varios términos constantes, debe utilizar una incógnita o una variable independiente.

En un mismo valor, un símbolo designa siempre lo mismo: dos pruebas de un valor no pueden dar el mismo nombre a dos influencias distintas (dos variables distintas, o una variable y un valor vinculado), y una influencia que varias pruebas comparten (el mismo valor vinculado, o la misma variable) tiene el mismo símbolo en todas. Una prueba que infringe esta regla es rechazada, y el Genio recibe los símbolos ya utilizados para reutilizarlos.

Las influencias de un valor son las de todas sus pruebas reunidas. Sus puntos de interpolación funcionales son el promedio ponderado de las funciones de sus pruebas, en la fecha de la máquina del tiempo: en la fecha de cada punto, cada prueba pesa tanto como su voto en el valor, y una prueba que no tiene función en esa fecha no participa en el promedio. Una variable compartida por varias pruebas toma, de la misma manera, el promedio ponderado de sus partes. La función de un punto está oculta por defecto: un botón permite mostrarla u ocultarla. Cuando proviene de varias pruebas, se muestra como el promedio ponderado con su división, $\dfrac{\sum_i w_i\,g_i}{\sum_i w_i}$, donde $g_i$ es la función de la prueba $i$ y $w_i$ su peso en el voto.

Para saber qué impacto tienen las influencias sobre los valores, [ve aquí](./operacion.md#influencia).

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
