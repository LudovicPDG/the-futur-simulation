🌐 **Langue :** [English](../EN/operation.md) · **Français** · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Système de preuve

## Texte et tableau

Dans le système de preuve, quand une valeur textuelle ou un tableau est contestée, la valeur affichée est celle de la preuve ayant le plus haut score. Ce score est simplement le produit de la véracité, de la pertinence et de la certitude (100 − incertitude) de la preuve ; la valeur gagnante remplace l'ancienne valeur affichée.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$ : nouvelle valeur affichée.
- $X_i$ : valeur défendue par la preuve $i$.
- $V_i$ : véracité de la preuve $i$.
- $R_i$ : pertinence de la preuve $i$.
- $I_i$ : incertitude de la preuve $i$.
- $\arg\max$ : sélectionne la preuve ayant le score maximal.

## Valeur numérique et fonction

Dans le système de preuve, quand une valeur numérique est contestée, on calcule la moyenne pondérée de toutes les valeurs proposées, où le poids est véracité × originalité × pertinence × certitude. La certitude est la moyenne de $100-Ih_i$ et de $100-Ib_i$, c'est-à-dire de l'incertitude haute et de l'incertitude basse retournées pour qu'une forte incertitude réduise le poids. Les preuves dont la véracité, l'originalité, la pertinence ou la certitude est inférieure à 10 ne sont pas comptées, pour éviter le spam et certaines données aberrantes.

$$
X_{\text{new}}=
\frac{\sum_i X_i\,w_i}
{\sum_i w_i}
\qquad\text{avec}\qquad
w_i=V_iO_iR_i\,\frac{(100-Ih_i)+(100-Ib_i)}{2}
$$

- $X_{\text{new}}$ : nouvelle valeur calculée.
- $X_i$ : valeur défendue par la preuve $i$.
- $V_i$ : véracité de la preuve $i$.
- $O_i$ : originalité de la preuve $i$.
- $R_i$ : pertinence de la preuve $i$.
- $Ih_i$ : incertitude haute de la preuve $i$.
- $Ib_i$ : incertitude basse de la preuve $i$.
- $w_i$ : poids de la preuve $i$.
- $\sum_i$ : somme sur toutes les preuves considérées.

**Condition d'exclusion :** Les preuves ayant une véracité, une originalité ou une pertinence inférieure à 10 ne sont pas prises en compte dans le calcul. Il en va de même pour la certitude : une preuve dont l'incertitude haute ou basse dépasse 90 (soit $100-Ih_i<10$ ou $100-Ib_i<10$) est ignorée.

**Fonction (évolution).** Dans cette simulation, une fonction est une valeur dans le temps. On effectue donc exactement les mêmes opérations, en calculant simplement la valeur de la fonction à un instant $t$.

## Booléen

Un booléen n'est pas moyenné : il est décidé par un vote pondéré. Chaque preuve comptée vote pour `true` ou `false` avec le poids $w_i = V_iO_iR_i(100-I_i)$ (même condition d'exclusion que pour une valeur numérique, appliquée à $100-I_i$).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, la nouvelle valeur est `true`.
- Si $B<0$, la nouvelle valeur est `false`.
- Si $B=0$ (égalité, ou aucune preuve comptée), l'ancienne valeur est conservée.

## Lien

Une valeur B est influencée par les valeurs A auxquelles elle est liée. On ne raisonne pas sur les valeurs elles-mêmes, mais sur leur **évolution** (leur dérivée) : un lien décrit comment l'évolution de A fait évoluer B.

Chaque relation a :

- une **force** : l'intensité de l'effet de A sur B ;
- un **pourcentage** : la part que représente cette relation parmi toutes les influences sur B. Une relation peut donc avoir une force élevée mais peu d'influence, si elle ne représente qu'une petite part de l'ensemble.

La somme des pourcentages des relations d'une valeur doit rester **inférieure à 100** : il existe toujours des influences cachées, que la simulation ne connaît pas. Elles sont représentées par l'**évolution propre** de B.

$$
B'=B'_{\text{propre}}+\sum_j \frac{p_j}{100}\cdot F_j\cdot c_j\cdot A'_j
\qquad\text{avec}\qquad
\sum_j p_j<100
$$

- $B'$ : évolution de B.
- $B'_{\text{propre}}$ : évolution propre de B (sans les liens connus).
- $A'_j$ : évolution de la valeur A liée par la relation $j$.
- $F_j$ : force de la relation. Elle n'est pas bornée, mais elle est généralement comprise entre −1 et 1. Si elle est négative, B évolue dans le sens inverse de A.
- $p_j$ : pourcentage de la relation.
- $c_j$ : confiance dans la relation, entre 0 et 1.

La confiance tient compte à la fois de la fiabilité du lien et de celle de A :

$$
c_j=\underbrace{\frac{V_j}{100}\cdot\frac{O_j}{100}\cdot\frac{200-Ih_j-Ib_j}{200}}_{\text{fiabilité du lien}}\cdot\underbrace{\frac{V_{A_j}}{100}\cdot\frac{200-Ih_{A_j}-Ib_{A_j}}{200}}_{\text{fiabilité de A}}
$$

- $V_j$, $O_j$ : véracité et originalité de la relation.
- $Ih_j$, $Ib_j$ : incertitude haute et basse de la relation.
- $V_{A_j}$ : véracité de A.
- $Ih_{A_j}$, $Ib_{A_j}$ : incertitude haute et basse de A.

**Règles complémentaires :**

- **Exclusion :** comme pour les preuves, une relation dont la véracité, l'originalité ou la certitude est inférieure à 10 n'a aucun effet.
- **Unités :** A et B n'ont pas forcément la même unité (chômage en %, argent en €…). On utilise donc des évolutions relatives (en % par unité de temps).
- **Effet en chaîne :** B transmet à son tour son évolution aux faits qui lui sont liés, et ainsi de suite. Quand l'effet transmis devient négligeable (par exemple moins de 0,1 %), il n'est plus pris en compte et la propagation s'arrête sur ce chemin.
- **Boucles :** une modification de A peut entraîner une modification de B qui entraîne à son tour une modification de A (A → B → A). Pour éviter qu'une valeur se modifie elle-même à l'infini au même instant, chaque effet garde en mémoire le chemin qu'il a parcouru : il ne peut pas revenir, **à la même date**, sur une valeur déjà présente sur ce chemin. Le retour de la boucle est appliqué **au pas de temps suivant**. Une boucle peut donc s'amplifier (panique bancaire, épidémie…), mais progressivement dans le temps, comme dans la réalité.
- **Bornes :** une valeur ne sort jamais de ses bornes (par exemple 0 à 100 pour une satisfaction). C'est ce qui arrête naturellement une boucle qui s'emballe.
- **Booléen :** si A est un booléen, son évolution vaut +100 % quand il passe à `true` et −100 % quand il passe à `false`. Si B est un booléen, c'est son **existence** (sa probabilité) qui évolue.

---

← [Précédent : Fonctionnement](./fonctionnement.md) · [Suivant : Programmation](./programmation.md) →

| 📖 **Sommaire**                       |
| :------------------------------------ |
| [Présentation](./presentation.md)     |
| [Fonctionnement](./fonctionnement.md) |
| ▶ **Système de preuve**               |
| [Programmation](./programmation.md)   |
| [Structure](./structure.md)           |
