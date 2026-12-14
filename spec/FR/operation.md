🌐 **Langue :** [English](../EN/operation.md) · **Français** · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Opération

## Interpolation et point d'interpolation

Une valeur numérique qui ne dépend que du temps est une fonction $f(t)$. Au lieu de l'écrire à la main, l'utilisateur place des **points d'interpolation** $(t_k, y_k)$, avec $t_0 < t_1 < \dots < t_{m}$, et une **fonction d'interpolation** trace la courbe qui passe par tous ces points.

Dans cette simulation, la fonction d'interpolation est de type **PCHIP** (_Piecewise Cubic Hermite Interpolating Polynomial_). On la choisit parce qu'elle ne « déborde » pas : entre deux points, la courbe ne dépasse jamais leurs valeurs et elle est monotone là où les points le sont. Une interpolation cubique classique créerait des oscillations qui n'ont aucun sens (un prix qui devient négatif entre deux points positifs, par exemple).

### Point d'interpolation à valeur fonctionnelle

Quand une valeur dépend aussi d'autres valeurs $x = (x_1, \dots, x_n)$ (ses influences, voir [Influence](#influence)), un point d'interpolation n'est plus un nombre $y_k$ mais une **fonction** $g_k(x)$ qui décrit, à l'instant $t_k$, comment la valeur dépend de ces influences. Par exemple, à $t_k = 2030$ : $g_k(a, s) = a + s$ (le prix de la confiture est la somme du prix de l'abricot et du sucre), et à $t_{k+1} = 2040$ : $g_{k+1}(a, s) = a + 1{,}5\,s$.

La courbe se trace comme pour des points simples, avec une fonction d'interpolation de type PCHIP, mais **à influences fixées** : à un instant $t$ donné, avec les valeurs courantes $x$ des influences, on obtient les points $(t_k,\; g_k(x))$ et on évalue le PCHIP décrit ci-dessus sur ces points.

$$f(t, x) = \text{PCHIP}\big(\{(t_k,\; g_k(x))\}_k\big)(t)$$

Ainsi, à chaque instant $t_k$ la valeur est exactement égale à $g_k(x)$, et entre deux instants elle passe progressivement d'une fonction à l'autre, sans dépassement. Si une influence change, tous les $g_k(x)$ sont recalculés et la courbe est retracée. Hors des points, les mêmes fonctions d'extrapolation que ci-dessus s'appliquent, appliquées aux valeurs $g_k(x)$.

## Nombres trop grands

Une valeur peut grandir de plus en plus vite, à cause d'une [boucle d'influences](#boucles-dinfluences) ou simplement de sa propre fonction ($f(t) = 3^t$, par exemple). Ce n'est pas empêché : une hyperinflation ou une épidémie se comporte réellement ainsi. Les bornes naturelles d'une valeur restent respectées (par exemple 0 à 100 pour une satisfaction).

Si un calcul dépasse ce que la machine sait représenter (un résultat infini ou indéfini), la valeur garde son dernier résultat calculable et elle est signalée à l'utilisateur.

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
- **Boucles :** une modification de A peut entraîner une modification de B qui entraîne à son tour une modification de A (A → B → A). Pour éviter qu'une valeur se modifie elle-même à l'infini au même instant, chaque effet garde en mémoire le chemin qu'il a parcouru : il ne peut pas revenir, **à la même date**, sur une valeur déjà présente sur ce chemin. Le retour de la boucle est appliqué **au pas de temps suivant** (la durée d'un pas est celle des [boucles d'influences](#boucles-dinfluences)). Une boucle peut donc s'amplifier (panique bancaire, épidémie…), mais progressivement dans le temps, comme dans la réalité.
- **Bornes :** une valeur ne sort jamais de ses bornes (par exemple 0 à 100 pour une satisfaction). C'est ce qui arrête naturellement une boucle qui s'emballe.
- **Booléen :** si A est un booléen, son évolution vaut +100 % quand il passe à `true` et −100 % quand il passe à `false`. Si B est un booléen, c'est son **existence** (sa probabilité) qui évolue.

## Influence

### Action des influences

Quand une valeur prend dans sa fonction des influences liées à la simulation, [comme dit plus haut](./fonctionnement.md#déclaration-des-influences), si la valeur de ces influences change, la valeur change.

Par exemple, si le prix d'un kilo de confiture d'abricot suit cette fonction :

$$f(t, a(t), s(t), i(t)) = a(t) + s(t) + i(t)$$

- $t$ : temps de la simulation ;
- $a$ : prix du kilo d'abricots en fonction du temps ;
- $s$ : prix du kilo de sucre en fonction du temps ;
- $i$ : inconnue qui évolue en fonction du temps.

Si en 2030 on a $a(2030) = 10$, $s(2030) = 20$ et $i(2030) = 10$, alors $f(2030, a(2030), s(2030), i(2030)) = 40$.

Si quelqu'un modifie le prix du sucre et qu'en 2030 il passe à 24 €, le prix du kilo de confiture sera de 44 € si la valeur suit cette loi.

#### Action des influences sur les paramètres de valeur

**1. Calcul du pourcentage d'influence de chaque élément**

En plus d'influencer la valeur, les influences agissent aussi sur ses paramètres de valeur.

Pour savoir à quel point une influence pèse sur la valeur, on utilise les **valeurs de Shapley**. On ne supprime rien dans la fonction : pour « retirer » une influence, on la remplace par sa **valeur de référence**.

**Valeur de référence.** La référence d'une influence est $0$. Si $0$ rend le calcul impossible (l'influence est un diviseur ou l'argument d'un logarithme), sa référence est $1$.

Soit $N$ l'ensemble des influences, $n$ leur nombre, et $v(S)$ la valeur de la fonction à l'instant $t$ quand les influences de l'ensemble $S$ gardent leur valeur et que toutes les autres prennent leur référence. La contribution de l'influence $i$ est la moyenne de ce qu'elle change quand on la rajoute, sur tous les ordres possibles d'ajout des influences :

```math
\phi_i = \sum_{S \subseteq N \setminus \{i\}} \frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S \cup \{i\}) - v(S)\big)
```

Une contribution pouvant être négative, le pourcentage se calcule sur les valeurs absolues :

```math
p_i = \frac{|\phi_i|}{\sum_{j \in N}|\phi_j|}\times 100
```

Si le calcul reste impossible avec les références, ou si toutes les contributions valent $0$, les influences se partagent le pourcentage à parts égales : $p_i = \dfrac{100}{n}$.

Par exemple, pour $(a + b) \times s$ avec $a = 2$, $b = 3$ et $s = 4$, on obtient $\phi_a = 4$, $\phi_b = 6$ et $\phi_s = 10$, soit $20\,\%$, $30\,\%$ et $50\,\%$.

Le nombre de combinaisons double à chaque influence ajoutée : au-delà d'une dizaine d'influences, les contributions sont estimées en tirant au hasard une partie des ordres d'ajout.

**2. Modification de chaque paramètre de valeur**

**2.1 Véracité et incertitude**

La véracité et l'incertitude (haute et basse) d'une valeur possédant des influences sont calculées ainsi :

$$f(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Paramètre  | Signification                                              | Valeurs                                              |
| ---------- | ---------------------------------------------------------- | ---------------------------------------------------- |
| $f(t)$     | véracité ou incertitude de la variable à l'instant $t$     | de $V_{\min}$ à $V_{\max}$                           |
| $t$        | temps                                                      | selon l'unité choisie                                |
| $V_{\min}$ | valeur minimale que peut prendre la variable               | de $0$ à $V_{\max}$                                  |
| $V_{\max}$ | valeur maximale que peut prendre la variable               | de $V_{\min}$ à $100$                                |
| $n$        | nombre d'influences sur la variable                        | entier $\geq 1$                                      |
| $i$        | indice d'une influence                                     | de $1$ à $n$                                         |
| $v_i(t)$   | véracité ou incertitude de l'influence $i$ à l'instant $t$ | de $0$ à $100$                                       |
| $p_i(t)$   | pourcentage d'influence de $i$ à l'instant $t$             | $\geq 0$, avec une somme non nulle                   |

Le génie attribue $V_{\min}$ et $V_{\max}$, séparément pour la véracité, l'incertitude haute et l'incertitude basse :

- $V_{\max}$ évite qu'une personne déclare une relation sans queue ni tête mais avec de nombreuses influences ayant une véracité ou une incertitude élevée, afin d'obtenir mécaniquement des scores élevés. Il doit correspondre à la valeur que le génie aurait attribuée à cette valeur en temps normal. Cela peut paraître sévère, mais, comme dit plus haut, les valeurs ayant des influences ont souvent une véracité moins élevée car il est difficile de déterminer les influences d'une valeur.
- $V_{\min}$ est le score que la valeur conserve même si ses influences ont des scores très faibles. Le génie le choisit librement, jusqu'à $0$ : pour une preuve qu'il juge absurde, il peut la laisser tomber sous le [seuil d'exclusion](#valeur-numérique-et-fonction).

**2.2 Originalité et pertinence**

L'originalité et la pertinence d'une valeur possédant des influences sont calculées ainsi :

$$r(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{100 - \max\limits_{i \in N \setminus (I \cup U)} p_i(t)}{100}$$

| Paramètre  | Signification                                  | Valeurs                                           |
| ---------- | ---------------------------------------------- | ------------------------------------------------- |
| $r(t)$     | originalité ou pertinence à l'instant $t$      | de $V_{\min}$ à $V_{\max}$                        |
| $t$        | temps                                          | selon l'unité choisie                             |
| $V_{\min}$ | valeur minimale que peut prendre la variable   | de $0$ à $V_{\max}$                               |
| $V_{\max}$ | valeur maximale que peut prendre la variable   | de $V_{\min}$ à $100$                             |
| $N$        | ensemble des influences sur la variable        | ensemble fini                                     |
| $I$        | ensemble des variables indépendantes           | inclus dans $N$                                   |
| $U$        | ensemble des influences inconnues              | inclus dans $N$                                   |
| $i$        | indice d'une influence retenue                 | $i \in N \setminus (I \cup U)$, ensemble non vide |
| $p_i(t)$   | pourcentage d'influence de $i$ à l'instant $t$ | de $0$ à $100$                                    |

Plus une valeur est déterminée par une autre valeur de la simulation, moins elle apporte de nouveau : son originalité et sa pertinence baissent donc, de $V_{\max}$ vers $V_{\min}$, quand le pourcentage de la plus forte influence (hors variables indépendantes et inconnues) augmente. S'il n'y a aucune influence de ce type, le maximum est pris égal à $0$ et on obtient $V_{\max}$.

Le génie attribue $V_{\min}$ et $V_{\max}$, séparément pour l'originalité et pour la pertinence :

- $V_{\max}$ correspond à ce que le génie aurait attribué s'il avait dû estimer l'originalité ou la pertinence de cette valeur. Sans ce maximum, toutes les valeurs sans grande influence extérieure (hors variables indépendantes et inconnues) auraient une originalité et une pertinence élevées.
- $V_{\min}$ est le score que la valeur conserve même si elle dépend entièrement d'une autre valeur. Le génie le choisit librement, jusqu'à $0$ : il le met assez haut pour une preuve légitime (par exemple « prix de 100 pots = 100 × prix d'un pot »), et sous le [seuil d'exclusion](#valeur-numérique-et-fonction) pour une preuve recopiée ou sans valeur.

### Boucles d'influences

Deux valeurs peuvent s'influencer mutuellement : les salaires font monter les prix, qui font monter les salaires. La boucle peut aussi être plus longue ($A$ dépend de $B$, qui dépend de $C$, qui dépend de $A$). Calculées à la même date, ces valeurs s'attendraient les unes les autres sans fin.

**Détection.** On représente les dépendances (influences et [liens](#lien)) par un graphe, et l'**algorithme de Tarjan** y trouve les groupes de valeurs qui dépendent les unes des autres. Il est linéaire, en $O(V + E)$, où $V$ est le nombre de valeurs et $E$ le nombre de dépendances. Il n'est relancé que lorsqu'une dépendance change.

**Priorité à la plus ancienne.** Dans un tel groupe, une valeur lit sans décalage les valeurs créées **après** elle. Elle lit avec un décalage d'un pas $d$ les valeurs créées **avant** elle (et elle-même, si elle se référence). Si deux valeurs ont été créées en même temps, celle qui a le plus petit identifiant est considérée comme la plus ancienne. Toute boucle contient ainsi au moins un décalage.

Par exemple, si $A$ est plus ancienne que $B$ :

$$A(t) = f\big(B(t)\big) \qquad B(t) = g\big(A(t - d)\big)$$

L'influence reste mutuelle, mais l'aller-retour se déroule dans le temps, et chaque valeur reste exactement égale à sa fonction. Les valeurs qui ne font partie d'aucune boucle ne subissent aucun décalage.

**Durée d'un pas.** Le pas $d$ est d'un an par défaut. Le génie peut en choisir un autre pour chaque influence, selon la vitesse réelle de la réaction (quelques jours pour une épidémie, plusieurs mois pour des salaires).

**Point de départ.** La boucle commence à la première date où toutes ses valeurs ont un point d'interpolation. Pour toute date lue avant ce départ, l'influence décalée prend la valeur calculée sans les preuves qui forment la boucle. S'il n'existe aucune autre preuve, la preuve doit fournir une **valeur initiale**, notée par le génie comme les autres valeurs.

**Limite de calcul.** Une boucle est calculée en $1000$ pas au maximum : au-delà, le pas est allongé, au prix d'un peu de précision.

---

← [Précédent : Fonctionnement](./fonctionnement.md) · [Suivant : Programmation](./programmation.md) →

| 📖 **Sommaire**                       |
| :------------------------------------ |
| [Présentation](./presentation.md)     |
| [Fonctionnement](./fonctionnement.md) |
| ▶ **Système de preuve**               |
| [Programmation](./programmation.md)   |
| [Structure](./structure.md)           |
