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

## Valor numérico, booleano y función

En el sistema de pruebas, cuando se refuta un valor, se calcula la media ponderada de todos los valores propuestos, donde el peso es veracidad × originalidad × pertinencia. Las pruebas cuya veracidad, originalidad o pertinencia sea inferior a 10 no se cuentan, para evitar el spam y ciertos datos aberrantes.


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
