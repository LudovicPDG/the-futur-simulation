🌐 **Langue :** [English](../EN/functioning.md) · **Français** · [Español](../ES/funcionamiento.md) · [Deutsch](../DE/funktionsweise.md)

---

# Fonctionnement

La simulation est composée de **faits** et de **liens** :

- un **fait** est une chose du monde : une personne, une organisation, un événement, une action…
- un **lien** relie des faits entre eux et décrit comment l'un influence l'autre.

La simulation est donc représentée sous la forme d'un graphe : les faits sont les sommets, les liens sont les arcs entre eux.

Quatre mécanismes font fonctionner l'ensemble :

1. [Le Génie](#le-génie) crée et estime les éléments.
2. [La machine à voyager dans le temps](#la-machine-à-voyager-dans-le-temps) modifie l'époque simulée.
3. [Les faits](#les-faits) sont de types prédéfinis, qui héritent les uns des autres.
4. [Les liens](#les-liens) propagent l'influence d'un fait à l'autre.

Enfin, [tout peut être contesté](#le-système-de-preuves) grâce aux preuves.

---

## Le Génie

Le Génie est l'IA de la simulation. L'utilisateur lui parle en langage naturel, par exemple « crée telle organisation » ou « ajoute telle preuve ».

Il sert à construire le monde sans que l'utilisateur ait à tout remplir à la main :

- il crée les faits (personnes, organisations, événements, actions…) ;
- pour une personne ou une organisation réelle, il cherche à retrouver des informations fiables ;
- il estime les valeurs de départ : dates, quantités, probabilités ;
- il crée les liens entre les faits ;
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

## Les liens

Un lien relie deux faits, de n'importe quel type, et est composé d'une ou plusieurs **relations**, chacune décrivant comment une valeur de l'un influencent une valeur de l'autre. Par exemple, « plus il y a de chômage, plus la satisfaction d'un groupe baisse ».

Les faits reliés grace au liens forment un graphe : modifier un fait modifie ceux qui lui sont liés, et ainsi de suite, de proche en proche.

Un lien a lui aussi une existence, une originalité et un impact, comme un fait. Il est composé de **relation**, chacun décrivant comment une caractéristique d'un fait A influence une caractéristique d'un fait B. Un élément peut agir dans un sens, dans l'autre, ou dans les deux. Comme les valeurs d'un fait, tous les éléments d'un lien peuvent être contestés par des preuves.

Chaque élément d'un lien possède une **véracité**, une **incertitude** (haute et basse) et une **originalité**, comme la plupart des valeurs d'un fait. Il possède en plus comme valeur propre, la **force**, qui décrit l'intensité de l'influence exercée par le lien et le **pourcentage**, qui décrit a combiten de pourcentage cette force correspond par rapport b a l'ensemble des force connue et inconnue.

Pour savoir comment un lien modifie un fait, [cliquez ici](./operation.md#lien).

---

## Système de preuve et valeur

### Valeur

Dans cette simulation, chaque valeur possède des paramètres de valeur qui sont : l'incertitude et la véracité.

En plus de cela, chaque valeur possède un impact, composé de deux valeurs (l'impact moyen et le nombre de personnes impactées). Cela décrit à quel point cette valeur impacte les autres valeurs. Si vous voulez en savoir plus sur l'impact, [cliquez ici](#impact-et-score-global).

Les valeurs numériques et les fonctions ont deux types d'incertude : l'incertitude du bas et l'incertitude du haut.

Les valeurs faisant partie d'un tableau possèdent deux paramètres de valeur en plus : l'originalité et la pertinence.

Voici en détail à quoi servent ces différents paramètres de valeur :

- **véracité** : à quel point le Génie juge que cette valeur est véridique ;
- **incertitude** : décrit à quel point les personnes sont incertaines concernant cette valeur ;
- **pertinence** : à quel point cette valeur est pertinente par rapport au fait. Une preuve peut être véridique mais impertinente ;
- **originalité** : à quel point la preuve est originale et apporte quelque chose de nouveau. Cela évite les doublons et le spam.

Il existe différent type de valeur: les valeur textuel et numérique (chiffre, fonction, booleun).

les parametre de valeur sont toujours des fonction prenant comme parametre t (le temps).

La plupart des valeur numérique sont des fonction prennant comme parametre au moins comme valeur, une valeur t qui correspond au temps dans la simulation. En plus de cela, ils peuvent prendre d'autre parametre relatif ou non a d'autre valeur dans la simulation [comme expliqué ici](fonctionnement.md#système-dinfluences-des-preuves).

Comme il est difficile de créer une fonction qui corresponde à la réalité de l'évolution d'une valeur, l'utilisateur peut faire créer cette fonction en mettant plusieur point (appelé point d'interpolation), en suite une fonction (appelé fonction d'interpolation) viendra relié les différent point [cela est détailler plus en détail ici](operation.md#interpoltion-et-point-dinterpolation).pour la partie de la courbe avant le premier point et après le dernier point, on peut utiliser des fonction d'extrapolation pour prolongé la courbe avant et après ces points.

Pour les valeurs ayant en plus de t des parametre relatif a d'autre valeur au lieu de mettre de simple point (point d'interpolation) a chaque instant t de la courbe, en peut mettre des fonction (des point d'interpolation a valeur fonctionnel) décrivant l'influence de chaque élément a chaque instant t de la courbe. Ensuite comme pour de simple point d'interpolation, une fonction (fonction d'interpolation) viendra tracé une fonction qui sera égal a chaque instant t a chacune de ces fonction. [Cela est décrit plus en détail ici](operation.md#point-dinterpolation-a-valeur-fonctionnel)

### Le système de preuves

Rien n'est considéré comme une vérité : **chaque élément peut être contesté**, qu'il s'agisse d'un fait, d'un lien ou d'une valeur précise.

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
- la preuve d'origine est recopiée parmi ses sous-preuves, afin qu'elle soit elle aussi comptée dans le résultat. Cette copie n'est pas modifiable.

### Système d'influences des preuves

#### Rôle des influences

Le rôle des influences dans une preuve est de permettre à sa valeur d'être influencée par d'autres valeurs de la simulation. Ces influences peuvent provenir de valeurs appartenant au même fait ou de valeurs provenant d'autres faits.

En plus de cela pour rendre les diffénte fonction d'influence plus lisible on peut rajouté des variable non lié a la simulation et des inconnue [comme cela est décrit plus bas](#déclaration-des-influences).

Une preuve n'est toutefois pas obligée d'avoir beaucoup influences : Elle peut ne prendre que comme parametre t et n'avoir aucune influence.

Lorsqu'une preuve possède des influences, sa valeur peut évoluer automatiquement en fonction des changements de ces dernières.

Les valeur prenant en plus du temps des influence en souvent une véracité moins élévé car il est souvent difficile de déterminé les influence d'une valeur. Mais cela peut permettre d'expliquer au génie pourquoi on pense cela.

#### Déclaration des influences

Chaque preuve peut déclarer les éléments qui influencent sa valeur. Elle peut utiliser trois types de variables :

- Influences liées à la simulation : des valeurs correspondant au fait de la valeur ou à d'autres éléments de la simulation, quand ces valeur change, cela fait changer la valeur.

- Variables indépendantes : des variables ajoutées directement dans la preuve, qui ne correspondent à aucune valeur existante dans la simulation, se sont belle et bien des variable mais elle ne change pas car elle n'ont pas de système de preuve, elle ne peut donc pas modifier la preuve après ca création. Une variable indépendant sert a rendre les fonction d'influence plus lisible. Elle possede leur propre valeur qui ne prend que t en paramtre. Elles ont leur propre véracité et incertitude (haute et basse) qui sont définie que avec t

- Inconnues : des variables dont on ne connaît pas la nature ou l'origine, mais dont on sait qu'elles influencent le résultat final. elle fonctionne comme des variable indépendante. Les inconnues permettent notamment de prendre en compte des facteurs non identifiés ou des phénomènes que le modèle ne sait pas encore expliquer.

pour savoir l'impact qu'on les influence sur les valeur [rendez vous ici](operation.md#influence).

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
