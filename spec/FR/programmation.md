🌐 **Langue :** [English](../EN/programing.md) · **Français** · [Español](../ES/programacion.md) · [Deutsch](../DE/programmierung.md)

---

Ce projet suit une méthode de développement dite « spec driven development », appliquée de manière très stricte : la quasi-totalité du logiciel doit être décrite dans la spec.

Cela présente deux avantages :

- le projet reste compréhensible par des personnes sans compétence technique en développement logiciel ;
- le projet peut être modifié avec l'aide d'une IA, simplement en modifiant la spec.

Fonctionnement :

1. L'utilisateur modifie la spec.
2. L'utilisateur demande à son IA d'appliquer ces modifications.
3. L'IA lit ce que l'utilisateur a changé dans la spec, puis effectue les changements correspondants dans le code.

Si la spec est traduite en plusieurs langues, l'utilisateur peut ne modifier la spec que dans la langue de son choix : l'IA reporte ensuite ces modifications, traduites, dans toutes les autres langues.

Si l'utilisateur demande directement à son IA de modifier le projet sans passer par la spec, l'IA doit, en plus de modifier le projet, mettre à jour la spec dans toutes les langues, afin qu'elle reste fidèle à l'état du projet.

Pour que cela fonctionne, l'utilisateur doit utiliser un système de versionnage comme Git. Par exemple, avec Git, il fait un `commit` et un `push` à chaque fois qu'il est satisfait du travail de l'IA. Cela permet à lui et à l'IA de comparer facilement ce qui a changé et de revenir en arrière si besoin.

---

← [Précédent : Système de preuve](./operation.md) · [Suivant : Structure](./structure.md) →

| 📖 **Sommaire** |
| :--- |
| [Présentation](./presentation.md) |
| [Fonctionnement](./fonctionnement.md) |
| [Système de preuve](./operation.md) |
| ▶ **Programmation** |
| [Structure](./structure.md) |
