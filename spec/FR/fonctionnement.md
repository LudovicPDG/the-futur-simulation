🌐 **Langue :** [English](../EN/functioning.md) · **Français** · [Español](../ES/funcionamiento.md) · [Deutsch](../DE/funktionsweise.md)

---

# Fonctionnement

La simulation est composée de **faits**, dont les valeurs peuvent dépendre les unes des autres grâce aux **influences** :

- un **fait** est une chose du monde : une personne, une organisation, un événement, une action…
- une **influence** indique qu'une valeur dépend d'une autre valeur, du même fait ou d'un autre fait.

La simulation est donc représentée sous la forme d'un graphe : les faits sont les sommets, les influences entre leurs valeurs sont les arcs.

Quatre mécanismes font fonctionner l'ensemble :

1. [Le Génie](#le-génie) crée et estime les éléments.
2. [La machine à voyager dans le temps](#la-machine-à-voyager-dans-le-temps) modifie l'époque simulée.
3. [Les faits](#les-faits) sont de types prédéfinis, qui héritent les uns des autres.
4. [Les influences](#les-influences) propagent les changements d'une valeur à l'autre.

Enfin, [tout peut être contesté](#le-système-de-preuves) grâce aux preuves.

---

## Le Génie

Le Génie est l'IA de la simulation. L'utilisateur lui parle en langage naturel, par exemple « crée telle organisation » ou « ajoute telle preuve ».

Il sert à construire le monde sans que l'utilisateur ait à tout remplir à la main :

- il crée les faits (personnes, organisations, événements, actions…) ;
- pour une personne ou une organisation réelle, il cherche à retrouver des informations fiables ;
- il estime les valeurs de départ : dates, quantités, probabilités ;
- il déclare les influences entre les valeurs ;
- il évalue les preuves : leur crédibilité et leur impact.

L'IA coûte cher : le Génie n'intervient que lorsqu'un élément est créé ou modifié. Ensuite, la simulation calcule seule les conséquences.

## La machine à voyager dans le temps

Dans cette simulation, on peut modifier l'époque modélisée grâce à un élément appelé la machine à voyager dans le temps. Pour cela, il suffit de faire glisser la barre de défilement de la machine à voyager dans le temps, à droite de l'écran, ou de changer manuellement la date au-dessus de cet élément. Cela modifie certaines variables de la simulation, car la plupart des valeurs numériques y sont des fonctions prenant comme argument une variable t, qui décrit l'évolution de l'élément en fonction du temps. La machine à voyager dans le temps modifie donc l'argument t des différentes fonctions.

---

## Les faits

Les faits sont l'élément de base de la simulation : c'est un type générique qui peut représenter n'importe quel type de chose.
Certains types de faits existent déjà dans la simulation. Chacun a des champs propres, et certains types **héritent** d'un autre : ils reprennent tout ce que leur parent contient, puis ajoutent leurs particularités.

```
Fait
├─ Action
├─ Ressource matérielle
├─ Personnage
│  ├─ Personne
│  └─ Organisation
│     └─ Groupe d'intérêt
└─ Événement
   ├─ Évolution
   └─ Classement
```

### Fait

C'est la base de tout. Tous les autres types en héritent. Un fait possède :

- un **nom** et une **description**;
- un **type** ;
- des **informations libres** supplémentaires ;
- une **existence** : la probabilité, à chaque date, que le fait existe réellement. Elle est proche de 0 avant son début, haute pendant, et retombe à 0 après sa fin. Un fait inventé ou fictif reste à une valeur très basse ;
- une **originalité** : est-ce une copie de quelque chose d'existant ? Elle évite qu'on répète la même chose pour peser plus ;
- un **impact** : l'effet moyen du fait sur chaque personnage qu'il touche ;
- un **nombre de personnes impactées**.

Un fait sans autre type est donc l'affirmation la plus générale, par exemple « il y a 8 milliards d'humains ».

### Personnage

Un personnage est un fait qui peut agir. Il hérite de Fait et ajoute :

- de l'**argent** possédé ou contrôlé ;
- des **pouvoirs** : ce qu'il est capable de faire ;
- des **volontés** : ce qu'il veut faire ou obtenir ;
- une **satisfaction** : la part de ses volontés qui sont réalisées.

Un personnage peut être de trois sortes :

- **Personne** : un individu. Son existence va de sa naissance à sa mort.
- **Organisation** : entreprise, association, État, parti… Elle remplace la satisfaction par la **satisfaction moyenne de ses membres**, et ajoute le **nombre de personnes** qui la composent. Son existence va de sa fondation à sa dissolution.
- **Groupe d'intérêt** : une organisation dont les membres partagent une même volonté (écologistes, conservateurs…). Il hérite de tout ce qu'a une organisation. Il permet de relier un événement ou une action à tout un groupe plutôt qu'à des millions de personnes une par une, ou à plusieurs groupes.

### Événement

Un événement est un fait qui peut arriver. Il hérite de Fait, et son existence devient la probabilité qu'il ait lieu. Il en existe deux variantes :

- **Évolution** : une courbe qui décrit une grandeur dans le temps (émissions de CO₂, prix du pétrole…), avec une unité et une marge d'incertitude.
- **Classement** : une liste d'éléments avec une valeur (résultat d'une élection, championnat…).

### Action

Une action est un fait réalisé par un ou plusieurs personnages. Elle hérite de Fait et décrit ce qu'il faut pour agir :

- les **ressources matérielles** utilisées, et celles qui sont nécessaires ;
- l'**argent** utilisé, et l'argent nécessaire ;
- les **humains** mobilisés, et ceux qui sont nécessaires.

### Ressource matérielle

Un objet, une matière ou une machine. Elle hérite de Fait et ajoute son **nombre d'unités**, sa **valeur financière** et ce qu'elle permet de faire.

---

## Les influences

Une influence indique qu'une valeur dépend d'une autre, qu'elle appartienne au même fait ou à un autre. Par exemple, « plus il y a de chômage, plus la satisfaction d'un groupe baisse » : la satisfaction du groupe prend le chômage comme influence.

Les valeurs ainsi reliées forment un graphe : modifier une valeur modifie celles qui en dépendent, et ainsi de suite, de proche en proche. Deux valeurs peuvent aussi [s'influencer mutuellement](./operation.md#boucles-dinfluences).

Les influences sont déclarées dans les [preuves](#le-système-de-preuves) d'une valeur, et peuvent donc être contestées par d'autres preuves. Pour savoir comment les déclarer, [cliquez ici](#déclaration-des-influences) ; pour savoir comment elles agissent sur une valeur, [cliquez ici](./operation.md#influence).

---

## Système de preuve et valeur

### Valeur

Dans cette simulation, chaque valeur possède des paramètres de valeur qui sont : l'incertitude et la véracité.

En plus de cela, chaque valeur possède un impact, composé de deux valeurs (l'impact moyen et le nombre de personnes impactées). Cela décrit à quel point cette valeur impacte les autres valeurs. Si vous voulez en savoir plus sur l'impact, [cliquez ici](#impact-et-score-global).

Les valeurs numériques et les fonctions ont deux types d'incertitude : l'incertitude basse et l'incertitude haute.

Les valeurs faisant partie d'un tableau possèdent deux paramètres de valeur en plus : l'originalité et la pertinence.

Voici en détail à quoi servent ces différents paramètres de valeur :

- **véracité** : à quel point le Génie juge que cette valeur est véridique ;
- **incertitude** : décrit à quel point les personnes sont incertaines concernant cette valeur ;
- **pertinence** : à quel point cette valeur est pertinente par rapport au fait. Une preuve peut être véridique mais impertinente ;
- **originalité** : à quel point la preuve est originale et apporte quelque chose de nouveau. Cela évite les doublons et le spam.

Il existe différents types de valeur : les valeurs textuelles et les valeurs numériques (nombre, fonction, booléen).

Les paramètres de valeur sont toujours des fonctions prenant comme paramètre $t$ (le temps).

La plupart des valeurs numériques sont des fonctions prenant comme paramètre au moins $t$, qui correspond au temps dans la simulation. En plus de cela, elles peuvent prendre d'autres paramètres, relatifs ou non à d'autres valeurs de la simulation, [comme expliqué plus bas](#système-dinfluences-des-preuves).

Comme il est difficile de créer à la main une fonction qui corresponde à la réalité de l'évolution d'une valeur, l'utilisateur peut la faire créer en plaçant plusieurs points (appelés **points d'interpolation**). Une **fonction d'interpolation** vient ensuite relier ces points [comme détaillé ici](./operation.md#interpolation-et-point-dinterpolation). Pour la partie de la courbe avant le premier point et après le dernier, on utilise des **fonctions d'extrapolation** qui prolongent la courbe.

Pour les valeurs qui prennent, en plus de $t$, des paramètres relatifs à d'autres valeurs, on peut remplacer les simples points par des **fonctions** (des points d'interpolation à valeur fonctionnelle) décrivant l'influence de chaque élément à un instant $t$ donné. Comme pour de simples points, une fonction d'interpolation trace ensuite une courbe qui, à chacun de ces instants, est égale à la fonction correspondante. [Cela est décrit plus en détail ici](./operation.md#point-dinterpolation-à-valeur-fonctionnelle).

### Le système de preuves

Rien n'est considéré comme une vérité : **chaque élément peut être contesté**, qu'il s'agisse d'un fait, d'une influence ou d'une valeur précise.

Chaque valeur naît avec une **preuve originale** : la première proposition, avec ses sources, ses scores et ses éventuelles influences.

Pour cela, on ajoute une **preuve** : un argument qui propose une autre valeur. Une preuve contient :

- ce qu'elle conteste et la valeur qu'elle propose ;
- des **sources** ;
- comment la **vérifier** et comment la **réfuter** ;
- ses propres scores : véracité, incertitude, pertinence et originalité.

Pour les valeurs sur lesquelles on ne peut pas faire d'opération mathématique, comme les valeurs textuelles ou les tableaux, on retient la valeur de la preuve qui a le meilleur score, calculé à partir de sa véracité et de sa pertinence. [Cette opération est détaillée ici](./operation.md#texte-et-tableau).

Pour les valeurs numériques et les fonctions, on fait simplement la moyenne pondérée de toutes les valeurs proposées. Le poids de chaque preuve est calculé à partir de sa véracité, de son originalité et de sa pertinence. Une preuve dont un de ces scores est trop faible est ignorée, pour empêcher quelqu'un de noyer un fait sous de multiples petites preuves sans valeur, ou de le fausser avec des données aberrantes. [Cette opération est détaillée ici](./operation.md#valeur-numérique-et-fonction).

Pour les booléens, on ne fait pas de moyenne : chaque preuve vote « vrai » ou « faux » avec son poids (calculé comme ci-dessus), et le camp qui pèse le plus l'emporte. [Cette opération est détaillée ici](./operation.md#booléen).

### Les sous-preuves

Une preuve peut elle-même être contestée par une **sous-preuve**. Une sous-preuve fonctionne comme une preuve, avec deux différences :

- elle ne peut modifier que les valeurs propres de la preuve contestée (son nom, sa description, ses sources, ses scores, etc.), mais pas la valeur qu'elle propose ;
- la preuve contestée est recopiée parmi ses sous-preuves, afin qu'elle soit elle aussi comptée dans le résultat. Cette copie n'est pas modifiable.

### Système d'influences des preuves

#### Rôle des influences

Le rôle des influences dans une preuve est de permettre à sa valeur d'être influencée par d'autres valeurs de la simulation. Ces influences peuvent provenir de valeurs appartenant au même fait ou de valeurs provenant d'autres faits.

Pour rendre les différentes fonctions d'influence plus lisibles, on peut aussi ajouter des variables non liées à la simulation et des inconnues, [comme décrit plus bas](#déclaration-des-influences).

Une preuve n'est toutefois pas obligée d'avoir beaucoup d'influences : elle peut ne prendre que $t$ comme paramètre et n'avoir aucune influence.

Lorsqu'une preuve possède des influences, sa valeur évolue automatiquement en fonction des changements de ces dernières.

Les valeurs qui dépendent d'influences en plus du temps ont souvent une véracité moins élevée, car il est difficile de déterminer les influences réelles d'une valeur. Mais cela permet d'expliquer au génie pourquoi on pense ce que l'on pense.

#### Déclaration des influences

Chaque preuve peut déclarer les éléments qui influencent sa valeur. Elle peut utiliser trois types d'éléments :

- **Valeurs liées** : des valeurs appartenant au fait de la valeur ou à d'autres éléments de la simulation. Quand elles changent, la valeur change aussi.

- **Variables indépendantes** : des variables déclarées à l'intérieur de la valeur, qui ne correspondent à aucune valeur existante de la simulation. Une variable indépendante sert à rendre les fonctions d'influence plus lisibles. Elle possède sa propre valeur, qui ne prend que $t$ en paramètre, ainsi que sa propre véracité, sa propre incertitude (haute et basse), sa propre pertinence et sa propre originalité, elles aussi des fonctions définies uniquement avec $t$. Comme pour les autres valeurs, l'utilisateur fixe la valeur et l'incertitude, et le Génie attribue la véracité, l'originalité et la pertinence. Elle ne possède pas son propre système de preuves : elle est directement incorporée dans la valeur. On peut la modifier grâce au système de preuves de la valeur.

- **Inconnues** : des variables dont on ne connaît pas la nature ou l'origine, mais dont on sait qu'elles influencent le résultat final. Elles fonctionnent comme des variables indépendantes. Les inconnues permettent de prendre en compte des facteurs non identifiés ou des phénomènes que le modèle ne sait pas encore expliquer.

Les fonctions qui relient les influences entre elles ne forment pas une expression à part : ce sont les [points d'interpolation à valeur fonctionnelle](./operation.md#point-dinterpolation-à-valeur-fonctionnelle) de la valeur. À chaque date d'un point, une fonction des influences, par exemple $f_{2030}(a, b, c)$, donne la valeur. Elle s'affiche sous ce point, dans la courbe de la valeur.

Un bouton **Influence** affiche la liste des influences de la valeur, classées selon ces trois types. Quand la valeur est une évolution, ce bouton se trouve dans sa fonction, au-dessus de la courbe, aussi bien pour la valeur que pour la **valeur souhaitée** d'une preuve. Sinon, il se trouve dans les paramètres de valeur. Chaque influence y affiche sa [valeur de Shapley et son pourcentage d'influence](./operation.md#action-des-influences-sur-les-paramètres-de-valeur) à la date de la machine à remonter le temps, avec une fonction qui montre l'évolution de ces deux valeurs. Une valeur liée affiche aussi sa propre valeur, son incertitude haute et basse, sa véracité, sa relevance et son originalité. Une valeur sans influence n'a pas ce bouton.

> [!IMPORTANT]
> Si une valeur prend des influences, elle ne peut pas avoir de terme constant. Si elle veut tout de même un ou plusieurs termes constants, elle doit utiliser une inconnue ou une variable indépendante.

Dans une même valeur, un symbole désigne toujours la même chose : deux preuves d'une valeur ne peuvent pas donner le même nom à deux influences différentes (deux variables différentes, ou une variable et une valeur liée), et une influence que plusieurs preuves partagent (la même valeur liée, ou la même variable) a le même symbole dans toutes. Une preuve qui enfreint cette règle est refusée, et le Génie reçoit les symboles déjà utilisés pour les réutiliser.

Les influences d'une valeur sont celles de toutes ses preuves réunies. Ses points d'interpolation fonctionnels sont la moyenne pondérée des fonctions de ses preuves, à la date de la machine à remonter le temps : à la date de chaque point, chaque preuve pèse autant que son vote dans la valeur, et une preuve qui n'a pas de fonction à cette date ne participe pas à la moyenne. Une variable partagée par plusieurs preuves prend, de la même façon, la moyenne pondérée de leurs parties. La fonction d'un point est masquée par défaut : un bouton permet de l'afficher ou de la cacher. Quand elle provient de plusieurs preuves, elle est affichée comme la moyenne pondérée avec sa division, $\dfrac{\sum_i w_i\,g_i}{\sum_i w_i}$, où $g_i$ est la fonction de la preuve $i$ et $w_i$ son poids dans le vote.

Pour savoir quel impact ont les influences sur les valeurs, [rendez-vous ici](./operation.md#influence).

## Impact et score global

---

← [Précédent : Présentation](./presentation.md) · [Suivant : Système de preuve](./operation.md) →

| 📖 **Sommaire**                     |
| :---------------------------------- |
| [Présentation](./presentation.md)   |
| ▶ **Fonctionnement**                |
| [Système de preuve](./operation.md) |
| [Programmation](./programmation.md) |
| [Structure](./structure.md)         |
