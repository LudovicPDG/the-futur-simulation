🌐 **Langue :** [English](../EN/operation.md) · **Français** · [Español](../ES/operacion.md) · [Deutsch](../DE/berechnung.md)

---

# Opération

## Interpolation et point d'interpolation

Une valeur numérique qui ne dépend que du temps est une fonction $f(t)$. Au lieu de l'écrire à la main, l'utilisateur place des **points d'interpolation** $(t_k, y_k)$, avec $t_0 < t_1 < \dots < t_{m}$, et une **fonction d'interpolation** trace la courbe qui passe par tous ces points.

Dans cette simulation, la fonction d'interpolation est de type **PCHIP** (_Piecewise Cubic Hermite Interpolating Polynomial_). On la choisit parce qu'elle ne « déborde » pas : entre deux points, la courbe ne dépasse jamais leurs valeurs et elle est monotone là où les points le sont. Une interpolation cubique classique créerait des oscillations qui n'ont aucun sens (un prix qui devient négatif entre deux points positifs, par exemple).

Avant le premier point et après le dernier, la courbe est prolongée par des **fonctions d'extrapolation**. L'utilisateur ou le Génie les choisit librement, une pour chaque côté. Elles rejoignent la courbe avec la même valeur et la même pente. Sans extrapolation, la courbe garde la valeur du point le plus proche.

### Point d'interpolation à valeur fonctionnelle

Quand une valeur dépend aussi d'autres valeurs $x = (x_1, \dots, x_n)$ (ses influences, voir [Influence](#influence)), un point d'interpolation n'est plus un nombre $y_k$ mais une **fonction** $g_k(x)$ qui décrit, à l'instant $t_k$, comment la valeur dépend de ces influences. Par exemple, à $t_k = 2030$ : $g_k(a, s) = a + s$ (le prix de la confiture est la somme du prix de l'abricot et du sucre), et à $t_{k+1} = 2040$ : $g_{k+1}(a, s) = a + 1{,}5\,s$.

La courbe se trace comme pour des points simples, avec une fonction d'interpolation de type PCHIP, mais **à influences fixées** : à un instant $t$ donné, avec les valeurs courantes $x$ des influences, on obtient les points $(t_k,\; g_k(x))$ et on évalue le PCHIP décrit ci-dessus sur ces points.

$$f(t, x) = \text{PCHIP}\big(\{(t_k,\; g_k(x))\}_k\big)(t)$$

Ainsi, à chaque instant $t_k$ la valeur est exactement égale à $g_k(x)$, et entre deux instants elle passe progressivement d'une fonction à l'autre, sans dépassement. Si une influence change, tous les $g_k(x)$ sont recalculés et la courbe est retracée. Hors des points, les mêmes fonctions d'extrapolation que ci-dessus s'appliquent, appliquées aux valeurs $g_k(x)$.

## Nombres trop grands

Une valeur peut grandir de plus en plus vite, à cause d'une [boucle d'influences](#boucles-dinfluences) ou simplement de sa propre fonction ($f(t) = 3^t$, par exemple). Ce n'est pas empêché : une hyperinflation ou une épidémie se comporte réellement ainsi. Les bornes naturelles d'une valeur restent respectées (par exemple 0 à 100 pour une satisfaction).

Si un calcul dépasse ce que la machine sait représenter (un résultat infini ou indéfini), la valeur garde son dernier résultat calculable et elle est signalée à l'utilisateur.

## Système de preuve

### Ordre de calcul

1. Chaque preuve est calculée avec ses [influences](#influence) : sa valeur, puis ses paramètres de valeur.
2. Les preuves sont ensuite combinées pour obtenir la valeur et ses paramètres de valeur.
3. Le résultat peut à son tour servir d'influence à d'autres valeurs.

Les paramètres de valeur (véracité, incertitude haute et basse) se combinent comme les valeurs, par une **moyenne pondérée** des preuves comptées, avec les mêmes poids $w_i$. Par exemple, pour la véracité :

```math
V = \frac{\sum_i V_i\,w_i}{\sum_i w_i}
```

Pour un texte ou un tableau, qui ne se moyennent pas, on garde les paramètres de la preuve gagnante. Pour un booléen, on fait la moyenne sur les preuves du camp gagnant.

### Texte et tableau

Dans le système de preuve, quand une valeur textuelle ou un tableau est contestée, la valeur affichée est celle de la preuve ayant le plus haut score. Ce score est simplement le produit de la véracité, de la pertinence et de la certitude (100 − incertitude) de la preuve ; la valeur gagnante remplace l'ancienne valeur affichée.

$$
X_{\text{new}}=X_{\arg\max_i(V_iR_i(100-I_i))}
$$

- $X_{\text{new}}$ : nouvelle valeur affichée.
- $X_i$ : valeur défendue par la preuve $i$.
- $V_i$ : véracité de la preuve $i$.
- $R_i$ : pertinence de la preuve $i$.
- $I_i$ : incertitude de la preuve $i$. Un texte ou un tableau n'a qu'une seule incertitude : il n'y a pas d'incertitude haute et basse à combiner.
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

Un booléen n'est pas moyenné : il est décidé par un vote pondéré. Chaque preuve comptée vote pour `true` ou `false` avec le poids $w_i = V_iO_iR_i(100-I_i)$ où $I_i = \dfrac{Ih_i+Ib_i}{2}$ est la moyenne de l'incertitude haute et de l'incertitude basse, comme pour une [valeur numérique](#valeur-numérique-et-fonction). La condition d'exclusion est aussi la même : une preuve dont l'incertitude haute ou basse dépasse 90 est ignorée.

$$
B=\sum_{i:\,X_i=\text{true}} w_i-\sum_{i:\,X_i=\text{false}} w_i
$$

- Si $B>0$, la nouvelle valeur est `true`.
- Si $B<0$, la nouvelle valeur est `false`.
- Si $B=0$ (égalité, ou aucune preuve comptée), l'ancienne valeur est conservée.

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

En plus d'influencer la valeur, les influences agissent aussi sur ses paramètres de valeur. Les calculs qui suivent donnent les scores de la **preuve** qui déclare les influences (dans les formules, « la valeur » désigne celle que propose cette preuve) ; les preuves d'une même valeur sont ensuite [combinées comme d'habitude](#valeur-numérique-et-fonction).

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

**Véracité.** La véracité d'une valeur possédant des influences est calculée ainsi :

$$V(t) = V_{\min} + (V_{\max} - V_{\min}) \times \frac{\sum_{i=1}^{n} v_i(t)\,p_i(t)}{100 \sum_{i=1}^{n} p_i(t)}$$

| Paramètre  | Signification                                  | Valeurs                            |
| ---------- | ---------------------------------------------- | ---------------------------------- |
| $V(t)$     | véracité de la valeur à l'instant $t$          | de $V_{\min}$ à $V_{\max}$         |
| $t$        | temps                                          | selon l'unité choisie              |
| $V_{\min}$ | véracité minimale de la valeur                 | de $0$ à $V_{\max}$                |
| $V_{\max}$ | véracité maximale de la valeur                 | de $V_{\min}$ à $100$              |
| $n$        | nombre d'influences sur la valeur              | entier $\geq 1$                    |
| $i$        | indice d'une influence                         | de $1$ à $n$                       |
| $v_i(t)$   | véracité de l'influence $i$ à l'instant $t$    | de $0$ à $100$                     |
| $p_i(t)$   | pourcentage d'influence de $i$ à l'instant $t$ | $\geq 0$, avec une somme non nulle |

Le génie attribue $V_{\min}$ et $V_{\max}$ :

- $V_{\max}$ évite qu'une personne déclare une relation sans queue ni tête mais avec de nombreuses influences très véridiques, afin d'obtenir mécaniquement une véracité élevée. Il doit correspondre à la véracité que le génie aurait attribuée à cette valeur en temps normal. Cela peut paraître sévère, mais, comme dit plus haut, les valeurs ayant des influences ont souvent une véracité moins élevée car il est difficile de déterminer les influences d'une valeur.
- $V_{\min}$ est la véracité que la valeur conserve même si ses influences en ont une très faible. Le génie le choisit librement, jusqu'à $0$ : pour une preuve qu'il juge absurde, il peut la laisser tomber sous le [seuil d'exclusion](#valeur-numérique-et-fonction).

**Incertitude.** Une valeur ne peut pas être plus sûre que ce qu'elle utilise. Son incertitude (haute et basse) part donc de la moyenne $M$ des incertitudes de ses influences, puis le génie y **ajoute** son doute $G$ sur la formule elle-même :

$$M(t) = \frac{\sum_{i=1}^{n} u_i(t)\,p_i(t)}{\sum_{i=1}^{n} p_i(t)} \qquad U(t) = M(t) + \big(100 - M(t)\big) \times \frac{G}{100}$$

- $U(t)$ : incertitude haute ou basse de la valeur à l'instant $t$, de $M(t)$ à $100$.
- $u_i(t)$ : incertitude de l'influence $i$ qui compte dans ce côté, choisie selon son sens (ci-dessous).
- $G$ : doute du génie sur la formule, de $0$ à $100$, attribué séparément pour l'incertitude haute et pour l'incertitude basse. Il vaut $0$ pour une formule certaine (« 100 pots × prix d'un pot ») et il est élevé pour une formule douteuse.

Le doute s'accumule le long d'une chaîne d'influences : une suite de suppositions est de moins en moins sûre.

**Sens des influences (incertitude uniquement).** Une influence peut pousser la valeur en sens inverse : dans $a - b$, si $b$ est bien plus grand que prévu, le résultat est bien plus petit. Avant de calculer $M$, on cherche donc le sens de chaque influence à l'instant $t$ : on l'augmente puis on la diminue d'une petite quantité $\varepsilon$, sans toucher aux autres, et on regarde la valeur.

| Sens    | Quand l'influence augmente               | $u_i$ pour l'incertitude haute | $u_i$ pour l'incertitude basse |
| ------- | ---------------------------------------- | ------------------------------ | ------------------------------ |
| direct  | la valeur monte                          | $H_i$                          | $B_i$                          |
| inverse | la valeur descend                        | $B_i$                          | $H_i$                          |
| indécis | elle ne bouge pas, ou fait un creux ou une bosse | $\max(H_i, B_i)$       | $\max(H_i, B_i)$               |

$H_i$ et $B_i$ sont les incertitudes haute et basse de l'influence $i$. La véracité n'est pas concernée par le sens.

Par exemple, pour $\text{bénéfice} = \text{prix} - \text{coût}$, avec $50\,\%$ d'influence chacun et $G = 0$ : le prix (direct) a une incertitude haute de $20$ et basse de $10$, le coût (inverse) une haute de $60$ et basse de $10$. L'incertitude haute du bénéfice vaut $(20 + 10)/2 = 15$ et la basse $(10 + 60)/2 = 35$.

Le sens ne se déduit pas des [valeurs de Shapley](#action-des-influences-sur-les-paramètres-de-valeur) : elles mesurent combien pèse une influence, et non dans quel sens elle pousse.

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

**Détection.** On représente les influences par un graphe, et l'**algorithme de Tarjan** y trouve les groupes de valeurs qui dépendent les unes des autres. Il est linéaire, en $O(V + E)$, où $V$ est le nombre de valeurs et $E$ le nombre de dépendances. Il n'est relancé que lorsqu'une dépendance change.

**Priorité à la plus ancienne.** Dans un tel groupe, une valeur lit sans décalage les valeurs créées **après** elle. Elle lit avec un décalage d'un pas $d$ les valeurs créées **avant** elle (et elle-même, si elle se référence). Si deux valeurs ont été créées en même temps, celle qui a le plus petit identifiant est considérée comme la plus ancienne. Toute boucle contient ainsi au moins un décalage.

Par exemple, si $A$ est plus ancienne que $B$ :

$$A(t) = f\big(B(t)\big) \qquad B(t) = g\big(A(t - d)\big)$$

L'influence reste mutuelle, mais l'aller-retour se déroule dans le temps, et chaque valeur reste exactement égale à sa fonction. Les valeurs qui ne font partie d'aucune boucle ne subissent aucun décalage.

**Durée d'un pas.** Le pas $d$ est d'un an par défaut. Le génie peut en choisir un autre pour chaque influence, selon la vitesse réelle de la réaction (quelques jours pour une épidémie, plusieurs mois pour des salaires).

**Point de départ.** La boucle commence à la première date où toutes ses valeurs ont un point d'interpolation. Pour toute date lue avant ce départ, l'influence décalée prend la valeur calculée sans les preuves qui forment la boucle. S'il n'existe aucune autre preuve, la preuve doit fournir une **valeur initiale**, notée par le génie comme les autres valeurs.

**Scores dans une boucle.** La véracité et l'incertitude ne sont pas recalculées à chaque pas : sinon elles seraient réduites à chaque tour, et une preuve finirait par passer sous le [seuil d'exclusion](#valeur-numérique-et-fonction) alors que rien n'a changé. Une influence lue avec décalage apporte donc sa valeur du pas précédent, mais ses scores calculés **sans les preuves qui forment la boucle** (ou ceux de la valeur initiale s'il n'existe aucune autre preuve). Les scores ne font ainsi le tour de la boucle qu'une seule fois.

**Limite de calcul.** Les $1000$ premiers pas durent $d$ ; ensuite, la durée d'un pas double tous les $100$ pas. Ce découpage part toujours du début de la boucle et ne dépend pas de la date regardée : déplacer la machine à voyager dans le temps ne change donc jamais le passé. Les dates lointaines sont un peu moins précises, mais restent rapides à calculer.

---

← [Précédent : Fonctionnement](./fonctionnement.md) · [Suivant : Programmation](./programmation.md) →

| 📖 **Sommaire**                       |
| :------------------------------------ |
| [Présentation](./presentation.md)     |
| [Fonctionnement](./fonctionnement.md) |
| ▶ **Système de preuve**               |
| [Programmation](./programmation.md)   |
| [Structure](./structure.md)           |
