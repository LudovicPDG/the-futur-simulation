# Sistema de pruebas

## Texto y tabla

En el sistema de pruebas, cuando se refuta un valor de texto o una tabla, el valor mostrado es el de la prueba con la puntuación más alta. Esta puntuación es simplemente el producto de la veracidad y la pertinencia de la prueba; el valor ganador sustituye al valor mostrado anteriormente.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i)}
$$

- $X_{\text{new}}$: nuevo valor mostrado.
- $X_i$: valor defendido por la prueba $i$.
- $V_i$: veracidad de la prueba $i$.
- $R_i$: pertinencia de la prueba $i$.
- $\arg\max$: selecciona la prueba con la puntuación máxima.

## Valor numérico

En el sistema de pruebas, cuando se refuta un valor numérico, se calcula la media ponderada de todos los valores propuestos, donde el peso es veracidad × originalidad × pertinencia. Las pruebas cuya veracidad, originalidad o pertinencia sea inferior a 10 no se cuentan, para evitar el spam y ciertos datos aberrantes.


$$
X_{\text{new}}=
\frac{\sum_i X_i(V_iO_iR_i)}
{\sum_i(V_iO_iR_i)}
$$

- $X_{\text{new}}$: nuevo valor calculado.
- $X_i$: valor defendido por la prueba $i$.
- $V_i$: veracidad de la prueba $i$.
- $O_i$: originalidad de la prueba $i$.
- $R_i$: pertinencia de la prueba $i$.
- $V_iO_iR_i$: peso de la prueba $i$.
- $\sum_i$: suma sobre todas las pruebas consideradas.

**Condición de exclusión:** Las pruebas con una veracidad, una originalidad o una pertinencia inferior a 10 no se tienen en cuenta en el cálculo.

## Booleano

Un booleano no se promedia: se decide mediante una votación ponderada. Cada prueba contada vota por `true` o `false` con el peso $w_i = V_iO_iR_i$ (mismo peso y misma condición de exclusión que para un valor numérico).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, el nuevo valor es `true`.
- Si $B<0$, el nuevo valor es `false`.
- Si $B=0$ (empate, o ninguna prueba contada), se conserva el valor anterior.

## Función (evolución)

Una evolución es un valor que cambia con el tiempo. Se compone de una o varias funciones ponderadas, más una incertidumbre superior y una incertidumbre inferior. Cuando se refuta una evolución, se deciden tres elementos por separado, cada uno únicamente por las pruebas que realmente lo modificaron. Por tanto, una prueba puede cambiar la función sin tocar su incertidumbre, y a la inversa.

**1. La función.** Se reúnen las funciones de todas las pruebas contadas. Cada prueba $i$ tiene un peso total $W_i = V_iO_iR_i$, normalizado sobre el conjunto de pruebas contadas, y reparte este peso entre sus propias funciones según sus pesos internos $c_{i,k}$:

$$
w_{i,k}=\frac{W_i}{\sum_j W_j}\cdot\frac{c_{i,k}}{\sum_{k'} c_{i,k'}}
$$

La evolución resultante es, por tanto, la media ponderada de las evoluciones propuestas. Su unidad es la de la primera prueba contada.

**2. La incertidumbre superior y la incertidumbre inferior.** Cada lado lo deciden las pruebas que lo modificaron. La nueva expresión es la media ponderada de sus expresiones, con los mismos pesos normalizados $W_i/\sum_j W_j$:

$$
U_{\text{new}}(t)=\sum_i \frac{W_i}{\sum_j W_j}\max\bigl(0,\,U_i(t)\bigr)
$$

Si una sola prueba modificó un lado, se utiliza su expresión tal cual. Si ninguna prueba modificó un lado, se conserva la existente.

**Condición de exclusión:** la misma que para un valor numérico (veracidad, originalidad o pertinencia inferior a 10).

Si no se cuenta ninguna prueba, la evolución no cambia.
