🌐 **Idioma:** [English](../EN/operation.md) · [Français](../FR/operation.md) · **Español** · [Deutsch](../DE/berechnung.md)

---

# Operaciones

## Interpolación y punto de interpolación

Un valor numérico que solo depende del tiempo es una función $f(t)$. En lugar de escribirla a mano, el usuario coloca **puntos de interpolación** $(t_k, y_k)$, con $t_0 < t_1 < \dots < t_{m}$, y una **función de interpolación** traza la curva que pasa por todos esos puntos.

En esta simulación, la función de interpolación es de tipo **PCHIP** (_Piecewise Cubic Hermite Interpolating Polynomial_). Se elige porque no «se desborda»: entre dos puntos, la curva nunca sobrepasa sus valores y es monótona allí donde los puntos lo son. Una interpolación cúbica clásica crearía oscilaciones sin ningún sentido (un precio que se vuelve negativo entre dos puntos positivos, por ejemplo).

Antes del primer punto y después del último, la curva se prolonga mediante **funciones de extrapolación**. El usuario o el Genio las eligen libremente, una para cada lado. Se unen a la curva con el mismo valor y la misma pendiente. Sin extrapolación, la curva mantiene el valor del punto más cercano.

### Punto de interpolación con valor funcional

Cuando un valor depende además de otros valores $x = (x_1, \dots, x_n)$ (sus influencias, véase [Influencia](#influencia)), un punto de interpolación ya no es un número $y_k$ sino una **función** $g_k(x)$ que describe, en el instante $t_k$, cómo depende el valor de esas influencias. Por ejemplo, en $t_k = 2030$: $g_k(a, s) = a + s$ (el precio de la mermelada es la suma del precio del albaricoque y del azúcar), y en $t_{k+1} = 2040$: $g_{k+1}(a, s) = a + 1{,}5\,s$.

La curva se traza como con puntos simples, con una función de interpolación de tipo PCHIP, pero **con las influencias fijadas**: en un instante $t$ dado, con los valores actuales $x$ de las influencias, se obtienen los puntos $(t_k,\; g_k(x))$ y se evalúa sobre ellos el PCHIP descrito más arriba.

$$f(t, x) = \text{PCHIP}\big(\{(t_k,\; g_k(x))\}_k\big)(t)$$

Así, en cada instante $t_k$ el valor es exactamente igual a $g_k(x)$, y entre dos instantes pasa progresivamente de una función a la otra, sin sobrepasarlas. Si una influencia cambia, todos los $g_k(x)$ se recalculan y la curva se vuelve a trazar. Fuera de los puntos se aplican las mismas funciones de extrapolación que antes, aplicadas a los valores $g_k(x)$.

## Números demasiado grandes

Un valor puede crecer cada vez más deprisa, a causa de un [bucle de influencias](#bucles-de-influencias) o simplemente por su propia función ($f(t) = 3^t$, por ejemplo). No se impide: una hiperinflación o una epidemia se comportan realmente así. Los límites naturales de un valor se siguen respetando (por ejemplo, de 0 a 100 para una satisfacción).

Si un cálculo supera lo que la máquina puede representar (un resultado infinito o indefinido), el valor conserva su último resultado calculable y se señala al usuario.

## Sistema de pruebas

### Orden de cálculo

1. Cada prueba se calcula con sus [influencias](#influencia): su valor y después sus parámetros de valor.
2. Las pruebas se combinan a continuación para obtener el valor y sus parámetros de valor.
3. El resultado puede a su vez servir de influencia a otros valores.

Los parámetros de valor (veracidad, incertidumbre alta y baja) se combinan como los valores, mediante una **media ponderada** de las pruebas contadas, con los mismos pesos $w_i$. Por ejemplo, para la veracidad:

```math
V = \frac{\sum_i V_i\,w_i}{\sum_i w_i}
```

Para un texto o una tabla, que no se pueden promediar, se conservan los parámetros de la prueba ganadora. Para un booleano, se hace la media sobre las pruebas del bando ganador.

### Texto y tabla

En el sistema de pruebas, cuando se refuta un valor de texto o una tabla, el valor mostrado es el de la prueba con la puntuación más alta. Esta puntuación es simplemente el producto de la veracidad, la pertinencia y la certeza (100 − incertidumbre) de la prueba; el valor ganador sustituye al valor mostrado anteriormente.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: nuevo valor mostrado.
- $X_i$: valor defendido por la prueba $i$.
- $V_i$: veracidad de la prueba $i$.
- $R_i$: pertinencia de la prueba $i$.
- $I_i$: incertidumbre de la prueba $i$. Un texto o una tabla solo tiene una incertidumbre: no hay incertidumbre alta y baja que combinar.
- $\arg\max$: selecciona la prueba con la puntuación máxima.

### Valor numérico y función

En el sistema de pruebas, cuando se refuta un valor numérico, se calcula la media ponderada de todos los valores propuestos, donde el peso es veracidad × originalidad × pertinencia × certeza. La certeza es la media de $100-Ih_i$ y $100-Ib_i$, es decir, de la incertidumbre alta e incertidumbre baja, invertidas para que una incertidumbre alta reduzca el peso. Las pruebas cuya veracidad, originalidad, pertinencia o certeza sea inferior a 10 no se cuentan, para evitar el spam y ciertos datos aberrantes.

$$
X_{\text{new}}=
\frac{\sum_i X_i\,w_i}
{\sum_i w_i}
\qquad\text{con}\qquad
w_i=V_iO_iR_i\,\frac{(100-Ih_i)+(100-Ib_i)}{2}
$$

- $X_{\text{new}}$: nuevo valor calculado.
- $X_i$: valor defendido por la prueba $i$.
- $V_i$: veracidad de la prueba $i$.
- $O_i$: originalidad de la prueba $i$.
- $R_i$: pertinencia de la prueba $i$.
- $Ih_i$: incertidumbre alta de la prueba $i$.
- $Ib_i$: incertidumbre baja de la prueba $i$.
- $w_i$: peso de la prueba $i$.
- $\sum_i$: suma sobre todas las pruebas consideradas.

**Condición de exclusión:** Las pruebas con una veracidad, una originalidad o una pertinencia inferior a 10 no se tienen en cuenta en el cálculo. Lo mismo ocurre con la certeza: se ignora una prueba cuya incertidumbre alta o baja supere 90 (es decir, $100-Ih_i<10$ o $100-Ib_i<10$).

**Función (evolución).** En esta simulación, una función es un valor en el tiempo. Por tanto, se realizan exactamente las mismas operaciones, simplemente calculando el valor de la función en un instante $t$.

### Booleano

Un booleano no se promedia: se decide mediante una votación ponderada. Cada prueba contada vota por `true` o `false` con el peso $w_i = V_iO_iR_i(100-I_i)$ donde $I_i = \dfrac{Ih_i+Ib_i}{2}$ es la media de la incertidumbre alta y la incertidumbre baja, como para un [valor numérico](#valor-numérico-y-función). La condición de exclusión también es la misma: se ignora una prueba cuya incertidumbre alta o baja supere 90.

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, el nuevo valor es `true`.
- Si $B<0$, el nuevo valor es `false`.
- Si $B=0$ (empate, o ninguna prueba contada), se conserva el valor anterior.

## Influencia

### Acción de las influencias

Cuando un valor toma en su función influencias vinculadas a la simulación, [como se ha dicho antes](./funcionamiento.md#declaración-de-las-influencias), si cambia el valor de esas influencias, cambia el valor.

Por ejemplo, si el precio de un kilo de mermelada de albaricoque sigue esta función:

$$f(t, a(t), s(t), i(t)) = a(t) + s(t) + i(t)$$

- $t$: tiempo de la simulación;
- $a$: precio del kilo de albaricoques en función del tiempo;
- $s$: precio del kilo de azúcar en función del tiempo;
- $i$: incógnita que evoluciona en función del tiempo.

Si en 2030 se tiene $a(2030) = 10$, $s(2030) = 20$ e $i(2030) = 10$, entonces $f(2030, a(2030), s(2030), i(2030)) = 40$.

Si alguien modifica el precio del azúcar y en 2030 pasa a 24 €, el precio del kilo de mermelada será de 44 € si el valor sigue esta ley.

#### Acción de las influencias sobre los parámetros de valor

**1. Cálculo del porcentaje de influencia de cada elemento**

Además de influir en el valor, las influencias actúan también sobre sus parámetros de valor. Los cálculos siguientes dan las puntuaciones de la **prueba** que declara las influencias (en las fórmulas, «el valor» designa el que propone esa prueba); las pruebas de un mismo valor se [combinan después como de costumbre](#valor-numérico-y-función).

Para saber cuánto pesa una influencia sobre el valor, se utilizan los **valores de Shapley**. No se suprime nada de la función: para «retirar» una influencia, se sustituye por su **valor de referencia**.

**Valor de referencia.** La referencia de una influencia es $0$. Si $0$ hace imposible el cálculo (la influencia es un divisor o el argumento de un logaritmo), su referencia es $1$.

Sea $N$ el conjunto de las influencias, $n$ su número y $v(S)$ el valor de la función en el instante $t$ cuando las influencias del conjunto $S$ conservan su valor y todas las demás toman su referencia. La contribución de la influencia $i$ es la media de lo que cambia al añadirla, sobre todos los órdenes posibles de adición de las influencias:

```math
\phi_i = \sum_{S \subseteq N \setminus \{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S \cup \{i\}) - v(S)\big)
```

Como una contribución puede ser negativa, el porcentaje se calcula sobre los valores absolutos:

```math
p_i = \frac{|\phi_i|}{\sum_{j \in N}|\phi_j|}\times 100
```

Si el cálculo sigue siendo imposible con las referencias, o si todas las contribuciones valen $0$, las influencias se reparten el porcentaje a partes iguales: $p_i = \dfrac{100}{n}$.

Por ejemplo, para $(a + b) \times s$ con $a = 2$, $b = 3$ y $s = 4$, se obtiene $\phi_a = 4$, $\phi_b = 6$ y $\phi_s = 10$, es decir, $20\,\%$, $30\,\%$ y $50\,\%$.

El número de combinaciones se duplica con cada influencia añadida: a partir de una decena de influencias, las contribuciones se estiman sorteando al azar una parte de los órdenes de adición.

**2. Modificación de cada parámetro de valor**

**2.1 Veracidad e incertidumbre**

**Veracidad.** La veracidad de un valor con influencias se calcula así:

$$V(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Parámetro  | Significado                                        | Valores                       |
| ---------- | -------------------------------------------------- | ----------------------------- |
| $V(t)$     | veracidad del valor en el instante $t$             | de $V_{\min}$ a $V_{\max}$    |
| $t$        | tiempo                                             | según la unidad elegida       |
| $V_{\min}$ | veracidad mínima del valor                         | de $0$ a $V_{\max}$           |
| $V_{\max}$ | veracidad máxima del valor                         | de $V_{\min}$ a $100$         |
| $n$        | número de influencias sobre el valor               | entero $\geq 1$               |
| $i$        | índice de una influencia                           | de $1$ a $n$                  |
| $v_i(t)$   | veracidad de la influencia $i$ en el instante $t$  | de $0$ a $100$                |
| $p_i(t)$   | porcentaje de influencia de $i$ en el instante $t$ | $\geq 0$, con una suma no nula |

El Genio asigna $V_{\min}$ y $V_{\max}$:

- $V_{\max}$ evita que alguien declare una relación sin pies ni cabeza pero con numerosas influencias muy veraces, para obtener mecánicamente una veracidad elevada. Debe corresponder a la veracidad que el Genio habría asignado a ese valor en circunstancias normales. Puede parecer severo, pero, como se ha dicho antes, los valores con influencias suelen tener una veracidad menor, porque es difícil determinar las influencias de un valor.
- $V_{\min}$ es la veracidad que el valor conserva aunque sus influencias tengan una muy baja. El Genio la elige libremente, hasta $0$: para una prueba que juzgue absurda, puede dejar que caiga por debajo del [umbral de exclusión](#valor-numérico-y-función).

**Incertidumbre.** Un valor no puede ser más seguro que aquello que utiliza. Su incertidumbre (alta y baja) parte, por tanto, de la media $M$ de las incertidumbres de sus influencias, y después el Genio le **añade** su duda $G$ sobre la propia fórmula:

$$M(t) = \frac{\sum_{i=1}^{n} u_i(t)\,p_i(t)}{\sum_{i=1}^{n} p_i(t)} \qquad U(t) = M(t) + \big(100 - M(t)\big) \times \frac{G}{100}$$

- $U(t)$: incertidumbre alta o baja del valor en el instante $t$, de $M(t)$ a $100$.
- $u_i(t)$: incertidumbre de la influencia $i$ que cuenta en este lado, elegida según su sentido (más abajo).
- $G$: duda del Genio sobre la fórmula, de $0$ a $100$, asignada por separado para la incertidumbre alta y para la incertidumbre baja. Vale $0$ para una fórmula cierta («100 tarros × precio de un tarro») y es elevada para una fórmula dudosa.

La duda se acumula a lo largo de una cadena de influencias: una sucesión de suposiciones es cada vez menos segura.

**Sentido de las influencias (solo incertidumbre).** Una influencia puede empujar el valor en sentido inverso: en $a - b$, si $b$ es mucho mayor de lo previsto, el resultado es mucho menor. Antes de calcular $M$, se busca por tanto el sentido de cada influencia en el instante $t$: se aumenta y después se disminuye en una pequeña cantidad $\varepsilon$, sin tocar las demás, y se observa el valor.

| Sentido  | Cuando la influencia aumenta             | $u_i$ para la incertidumbre alta | $u_i$ para la incertidumbre baja |
| -------- | ---------------------------------------- | -------------------------------- | -------------------------------- |
| directo  | el valor sube                            | $H_i$                            | $B_i$                            |
| inverso  | el valor baja                            | $B_i$                            | $H_i$                            |
| indeciso | no se mueve, o forma un hueco o una joroba | $\max(H_i, B_i)$               | $\max(H_i, B_i)$                 |

$H_i$ y $B_i$ son las incertidumbres alta y baja de la influencia $i$. La veracidad no se ve afectada por el sentido.

Por ejemplo, para $\text{beneficio} = \text{precio} - \text{coste}$, con un $50\,\%$ de influencia cada uno y $G = 0$: el precio (directo) tiene una incertidumbre alta de $20$ y baja de $10$, el coste (inverso) una alta de $60$ y baja de $10$. La incertidumbre alta del beneficio vale $(20 + 10)/2 = 15$ y la baja $(10 + 60)/2 = 35$.

El sentido no se deduce de los [valores de Shapley](#acción-de-las-influencias-sobre-los-parámetros-de-valor): miden cuánto pesa una influencia, no en qué sentido empuja.

**2.2 Originalidad y pertinencia**

La originalidad y la pertinencia de un valor con influencias se calculan así:

$$r(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{100 - \max\limits_{i \in N \setminus (I \cup U)} p_i(t)}{100}$$

| Parámetro  | Significado                                        | Valores                                           |
| ---------- | -------------------------------------------------- | ------------------------------------------------- |
| $r(t)$     | originalidad o pertinencia en el instante $t$      | de $V_{\min}$ a $V_{\max}$                        |
| $t$        | tiempo                                             | según la unidad elegida                           |
| $V_{\min}$ | valor mínimo que puede tomar la variable           | de $0$ a $V_{\max}$                               |
| $V_{\max}$ | valor máximo que puede tomar la variable           | de $V_{\min}$ a $100$                             |
| $N$        | conjunto de las influencias sobre la variable      | conjunto finito                                   |
| $I$        | conjunto de las variables independientes           | incluido en $N$                                   |
| $U$        | conjunto de las influencias desconocidas           | incluido en $N$                                   |
| $i$        | índice de una influencia retenida                  | $i \in N \setminus (I \cup U)$, conjunto no vacío |
| $p_i(t)$   | porcentaje de influencia de $i$ en el instante $t$ | de $0$ a $100$                                    |

Cuanto más determinado está un valor por otro valor de la simulación, menos novedad aporta: su originalidad y su pertinencia bajan, por tanto, de $V_{\max}$ hacia $V_{\min}$ cuando aumenta el porcentaje de la influencia más fuerte (sin contar las variables independientes ni las incógnitas). Si no hay ninguna influencia de este tipo, el máximo se toma igual a $0$ y se obtiene $V_{\max}$.

El Genio asigna $V_{\min}$ y $V_{\max}$, por separado para la originalidad y para la pertinencia:

- $V_{\max}$ corresponde a lo que el Genio habría asignado si hubiera tenido que estimar la originalidad o la pertinencia de ese valor. Sin este máximo, todos los valores sin una gran influencia exterior (sin contar las variables independientes ni las incógnitas) tendrían una originalidad y una pertinencia elevadas.
- $V_{\min}$ es la puntuación que el valor conserva aunque dependa por completo de otro valor. El Genio la elige libremente, hasta $0$: la fija lo bastante alta para una prueba legítima (por ejemplo, «precio de 100 tarros = 100 × precio de un tarro») y por debajo del [umbral de exclusión](#valor-numérico-y-función) para una prueba copiada o sin valor.

### Bucles de influencias

Dos valores pueden influirse mutuamente: los salarios hacen subir los precios, que hacen subir los salarios. El bucle también puede ser más largo ($A$ depende de $B$, que depende de $C$, que depende de $A$). Calculados en la misma fecha, estos valores se esperarían unos a otros sin fin.

**Detección.** Las influencias se representan mediante un grafo, y el **algoritmo de Tarjan** encuentra en él los grupos de valores que dependen unos de otros. Es lineal, en $O(V + E)$, donde $V$ es el número de valores y $E$ el número de dependencias. Solo se vuelve a ejecutar cuando cambia una dependencia.

**Prioridad a la más antigua.** En un grupo así, un valor lee sin desfase los valores creados **después** de él. Lee con un desfase de un paso $d$ los valores creados **antes** de él (y a sí mismo, si se referencia). Si dos valores se crearon al mismo tiempo, se considera más antiguo el que tiene el identificador más pequeño. Así, todo bucle contiene al menos un desfase.

Por ejemplo, si $A$ es más antiguo que $B$:

$$A(t) = f\big(B(t)\big) \qquad B(t) = g\big(A(t - d)\big)$$

La influencia sigue siendo mutua, pero la ida y vuelta se desarrolla en el tiempo, y cada valor sigue siendo exactamente igual a su función. Los valores que no forman parte de ningún bucle no sufren ningún desfase.

**Duración de un paso.** El paso $d$ es de un año por defecto. El Genio puede elegir otro para cada influencia, según la velocidad real de la reacción (unos días para una epidemia, varios meses para los salarios).

**Punto de partida.** El bucle comienza en la primera fecha en la que todos sus valores tienen un punto de interpolación. Para cualquier fecha leída antes de este inicio, la influencia desfasada toma el valor calculado sin las pruebas que forman el bucle. Si no existe ninguna otra prueba, la prueba debe proporcionar un **valor inicial**, puntuado por el Genio como los demás valores.

**Puntuaciones en un bucle.** La veracidad y la incertidumbre no se recalculan en cada paso: de lo contrario se reducirían en cada vuelta, y una prueba acabaría cayendo por debajo del [umbral de exclusión](#valor-numérico-y-función) sin que nada hubiera cambiado. Una influencia leída con desfase aporta por tanto su valor del paso anterior, pero sus puntuaciones calculadas **sin las pruebas que forman el bucle** (o las del valor inicial si no existe ninguna otra prueba). Así, las puntuaciones dan la vuelta al bucle una sola vez.

**Límite de cálculo.** Los primeros $1000$ pasos duran $d$; después, la duración de un paso se duplica cada $100$ pasos. Esta división parte siempre del inicio del bucle y no depende de la fecha observada: por tanto, mover la máquina del tiempo nunca cambia el pasado. Las fechas lejanas son un poco menos precisas, pero siguen siendo rápidas de calcular.

---

← [Anterior: Funcionamiento](./funcionamiento.md) · [Siguiente: Programación](./programacion.md) →

| 📖 **Índice** |
| :--- |
| [Presentación](./presentacion.md) |
| [Funcionamiento](./funcionamiento.md) |
| ▶ **Sistema de pruebas** |
| [Programación](./programacion.md) |
| [Estructura](./structure.md) |
