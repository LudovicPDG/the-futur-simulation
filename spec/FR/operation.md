# Système de preuve

## Texte et tableau

Dans le système de preuve, quand une valeur textuelle ou un tableau est contestée, la valeur affichée est celle de la preuve ayant le plus haut score. Ce score est simplement le produit de la véracité et de la pertinence de la preuve ; la valeur gagnante remplace l'ancienne valeur affichée.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i)}
$$

- $X_{\text{new}}$ : nouvelle valeur affichée.
- $X_i$ : valeur défendue par la preuve $i$.
- $V_i$ : véracité de la preuve $i$.
- $R_i$ : pertinence de la preuve $i$.
- $\arg\max$ : sélectionne la preuve ayant le score maximal.

## Valeur numérique

Dans le système de preuve, quand une valeur numérique est contestée, on calcule la moyenne pondérée de toutes les valeurs proposées, où le poids est véracité × originalité × pertinence. Les preuves dont la véracité, l'originalité ou la pertinence est inférieure à 10 ne sont pas comptées, pour éviter le spam et certaines données aberrantes.


$$
X_{\text{new}}=
\frac{\sum_i X_i(V_iO_iR_i)}
{\sum_i(V_iO_iR_i)}
$$

- $X_{\text{new}}$ : nouvelle valeur calculée.
- $X_i$ : valeur défendue par la preuve $i$.
- $V_i$ : véracité de la preuve $i$.
- $O_i$ : originalité de la preuve $i$.
- $R_i$ : pertinence de la preuve $i$.
- $V_iO_iR_i$ : poids de la preuve $i$.
- $\sum_i$ : somme sur toutes les preuves considérées.

**Condition d'exclusion :** Les preuves ayant une véracité, une originalité ou une pertinence inférieure à 10 ne sont pas prises en compte dans le calcul.

## Booléen

Un booléen n'est pas moyenné : il est décidé par un vote pondéré. Chaque preuve comptée vote pour `true` ou `false` avec le poids $w_i = V_iO_iR_i$ (même poids et même condition d'exclusion que pour une valeur numérique).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, la nouvelle valeur est `true`.
- Si $B<0$, la nouvelle valeur est `false`.
- Si $B=0$ (égalité, ou aucune preuve comptée), l'ancienne valeur est conservée.

## Fonction (évolution)

Une évolution est une valeur qui change dans le temps. Elle est composée d'une ou plusieurs fonctions pondérées, ainsi que d'une incertitude haute et d'une incertitude basse. Quand une évolution est contestée, trois éléments sont décidés séparément, chacun uniquement par les preuves qui l'ont réellement modifié. Une preuve peut donc changer la fonction sans toucher à son incertitude, et inversement.

**1. La fonction.** Les fonctions de toutes les preuves comptées sont réunies. Chaque preuve $i$ a un poids total $W_i = V_iO_iR_i$, normalisé sur l'ensemble des preuves comptées, et elle répartit ce poids entre ses propres fonctions selon leurs poids internes $c_{i,k}$ :

$$
w_{i,k}=\frac{W_i}{\sum_j W_j}\cdot\frac{c_{i,k}}{\sum_{k'} c_{i,k'}}
$$

L'évolution obtenue est donc la moyenne pondérée des évolutions proposées. Son unité est celle de la première preuve comptée.

**2. L'incertitude haute et l'incertitude basse.** Chaque côté est décidé par les preuves qui l'ont modifié. La nouvelle expression est la moyenne pondérée de leurs expressions, avec les mêmes poids normalisés $W_i/\sum_j W_j$ :

$$
U_{\text{new}}(t)=\sum_i \frac{W_i}{\sum_j W_j}\max\bigl(0,\,U_i(t)\bigr)
$$

Si une seule preuve a modifié un côté, son expression est utilisée telle quelle. Si aucune preuve n'a modifié un côté, l'existant est conservé.

**Condition d'exclusion :** la même que pour une valeur numérique (véracité, originalité ou pertinence inférieure à 10).

Si aucune preuve n'est comptée, l'évolution ne change pas.