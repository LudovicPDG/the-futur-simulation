🌐 **Langue :** [English](../EN/operation.md) · **Français** · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Opération

## Interpoltion et point d'interpolation

...(bla bla) En trace cette fonction avec une fonction d'interpolation de type pchip (bla bla) ...

### Point d'interpolation a valeur fonctionnel

... (bla bla) pareil avec en trace la courbe avec une fonction d'interpolation de type pchip (bla bla) ...



## Système de preuve

### Texte et tableau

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

### Valeur numérique et fonction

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

### Booléen

Un booléen n'est pas moyenné : il est décidé par un vote pondéré. Chaque preuve comptée vote pour `true` ou `false` avec le poids $w_i = V_iO_iR_i(100-I_i)$ (même condition d'exclusion que pour une valeur numérique, appliquée à $100-I_i$).

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, la nouvelle valeur est `true`.
- Si $B<0$, la nouvelle valeur est `false`.
- Si $B=0$ (égalité, ou aucune preuve comptée), l'ancienne valeur est conservée.

### Lien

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

## Influence

### Action des influences

Quand une valeur prend dans sa fonction des influence lié a la simulation [comme dit plus haut](#déclaration-des-influences) si la valeur de ces influence change, la valeur change.

par exemple si la valeur du prix d'un kilo de confiture d'abricot suit cette fonction:

f(t, a(t), s(t), i(t)) = (a(t) + s(t)) + i(t)

t = temps de la simulation
a = prix du kilo d'abrico en fonction du temps
s = prix du de sucre en fonction du temps
i = iconnu qui évolue en fonction du temps

si

t= 2030
a(2030)= 10
s(2030)= 20
i(2030)= 10

alors f(2030, a(2030), s(2030), i(2030)) = 40

si quelqu'un modifie le prix du sucre et qu'en 2030 il passe a 24€, le pris du kilo de confiture sera de 44€ si il suit cette loi.

##### Action des influence sur les parametres de valeur

1. Calcule du pourcentage d'influence de chaque élement de la simulation

En plus d'influencer la valeur, les influence influe aussi les parametre de valeur de la valeur.

Pour connaitre a quelle point une influence influe sur la valeur il faut prendre la valeur de shapley de chaque influence.

pour chaque facteur en fait donc:

$$\phi_i = \sum_{S \subseteq N \setminus \{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big[f(S \cup \{i\}) - f(S)\big]$$

une fois que l'on a la valeur de shapley de chaque élément qui influe la variable, il faut obtenir son pourcentage en faisant:

$$p_i = \frac{|\phi_i|}{\sum_{j \in N} |\phi_j|} \times 100$$

2. logique de modifaction de chaque paramtre de valeur

2.1 Véracité et incertitude

la logique qui modifie la véracité et l'uncertitude (hautes et basses) d'une variable possédant des influence est:

$$f(t) = V_{\max} \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Paramètre  | Signification                                              | Valeurs                            |
| ---------- | ---------------------------------------------------------- | ---------------------------------- |
| $f(t)$     | véracité ou incertitude de la variable à l'instant $t$     | de $0$ à $V_{\max}$                |
| $t$        | temps                                                      | selon l'unité choisie              |
| $V_{\max}$ | valeur maximale que peut prendre la variable               | $> 0$                              |
| $n$        | nombre d'influences sur la variable                        | entier $\geq 1$                    |
| $i$        | indice d'une influence                                     | de $1$ à $n$                       |
| $v_i(t)$   | véracité ou incertitude de l'influence $i$ à l'instant $t$ | de $0$ à $100$                     |
| $p_i(t)$   | pourcentage d'influence de $i$ à l'instant $t$             | $\geq 0$, avec une somme non nulle |

Le génie doit choisir un score max pour éviter qu'une personne mette une relation qui n'a ni queue ni tete mais avec plein d'influence ayant une véracité ou une uncertitude élévée, pour mécaniqement avoir des score élevé. La valeur max doit correspondre a la valeur que le génie aurait mis en tant normal a cette valeur. Cela peut parraitre assez sévére mais comme dit plus haut les valeur ayant des influence on souvent des véracité moins élévé car il est difficile de déterminé les influence d'une variable.

2.2 originalité et pertinance

la logique qui modifie l'originalité et la pertinance d'une variable est:

$$r(t) = V_{\max} \times \frac{100 - \max\limits_{i \in N \setminus (I \cup U)} p_i(t)}{100}$$

| Paramètre  | Signification                                  | Valeurs                                           |
| ---------- | ---------------------------------------------- | ------------------------------------------------- |
| $r(t)$     | part restante de la variable à l'instant $t$   | de $0$ à $V_{\max}$                               |
| $t$        | temps                                          | selon l'unité choisie                             |
| $V_{\max}$ | valeur maximale que peut prendre la variable   | $> 0$                                             |
| $N$        | ensemble des influences sur la variable        | ensemble fini                                     |
| $I$        | ensemble des variables indépendantes           | inclus dans $N$                                   |
| $U$        | ensemble des influences inconnues              | inclus dans $N$                                   |
| $i$        | indice d'une influence retenue                 | $i \in N \setminus (I \cup U)$, ensemble non vide |
| $p_i(t)$   | pourcentage d'influence de $i$ à l'instant $t$ | de $0$ à $100$                                    |


Comme avec la véracité et l'uncertitude on mais un max sinon toute les variable n'ayant pas énormement d'influence extérieur (hors variable indépndante et inconnue) aurait une originalité et relevance élevé. Comme pour la véracité et l'uncertitude la valeur max doit correspondre a ce que le génie aurait mis si il aurait du estimé l'originalité et la relevance d'une variable.

---

← [Précédent : Fonctionnement](./fonctionnement.md) · [Suivant : Programmation](./programmation.md) →

| 📖 **Sommaire**                       |
| :------------------------------------ |
| [Présentation](./presentation.md)     |
| [Fonctionnement](./fonctionnement.md) |
| ▶ **Système de preuve**               |
| [Programmation](./programmation.md)   |
| [Structure](./structure.md)           |
