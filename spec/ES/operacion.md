🌐 **Idioma:** [English](../EN/operation.md) · [Français](../FR/operation.md) · **Español** · [Deutsch](../DE/berechnung.md)

---

# Sistema de pruebas

## Texto y tabla

En el sistema de pruebas, cuando se refuta un valor de texto o una tabla, el valor mostrado es el de la prueba con la puntuación más alta. Esta puntuación es simplemente el producto de la veracidad, la pertinencia y la certeza (100 − incertidumbre) de la prueba; el valor ganador sustituye al valor mostrado anteriormente.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$: nuevo valor mostrado.
- $X_i$: valor defendido por la prueba $i$.
- $V_i$: veracidad de la prueba $i$.
- $R_i$: pertinencia de la prueba $i$.
- $I_i$: incertidumbre de la prueba $i$.
- $\arg\max$: selecciona la prueba con la puntuación máxima.

## Valor numérico y función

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

## Booleano

Un booleano no se promedia: se decide mediante una votación ponderada. Cada prueba contada vota por `true` o `false` con el peso $w_i = V_iO_iR_i(100-I_i)$ (misma condición de exclusión que para un valor numérico, aplicada a $100-I_i$).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, el nuevo valor es `true`.
- Si $B<0$, el nuevo valor es `false`.
- Si $B=0$ (empate, o ninguna prueba contada), se conserva el valor anterior.

## Vínculo


---

← [Anterior: Funcionamiento](./funcionamiento.md) · [Siguiente: Programación](./programacion.md) →

| 📖 **Índice** |
| :--- |
| [Presentación](./presentacion.md) |
| [Funcionamiento](./funcionamiento.md) |
| ▶ **Sistema de pruebas** |
| [Programación](./programacion.md) |
| [Estructura](./structure.md) |
