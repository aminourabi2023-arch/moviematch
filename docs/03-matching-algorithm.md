# 03 - Algorithme de matching

## 1. Objectif

L'objectif est de calculer un taux de compatibilité entre deux utilisateurs selon leurs goûts cinématographiques.

L'algorithme compare quatre critères :

- Films favoris.
- Genres préférés.
- Acteurs favoris.
- Années de sortie.

Le seuil de compatibilité est strictement supérieur à 75 %.

## 2. Pondération des critères

| Critère | Poids |
|---|---:|
| Films favoris | 40 % |
| Genres | 30 % |
| Acteurs | 20 % |
| Années de sortie | 10 % |
| Total | 100 % |

## 3. Similarité de Jaccard

La similarité entre deux ensembles est calculée avec la formule :

Similarity(A, B) = |A ∩ B| / |A ∪ B|

Cette formule est utilisée pour comparer les films favoris, les genres et les acteurs.

Si les deux ensembles sont vides, le critère est considéré comme indisponible. Il ne reçoit pas automatiquement un score de 100 %.

## 4. Comparaison des années

La comparaison des années prend en compte la proximité entre les années de sortie des films favoris.

Une faible différence entre les années indique une meilleure similarité.

La formule exacte sera définie et testée pendant l'implémentation.

## 5. Calcul du score global

Le score global est une moyenne pondérée des critères disponibles.

Score = somme(similarité × poids) / somme des poids disponibles

Les critères indisponibles sont exclus du calcul. Les poids restants sont normalisés.

Le résultat est compris entre 0 et 100 %.

## 6. Seuil de compatibilité

- Score supérieur à 75 % : utilisateur compatible.
- Score inférieur ou égal à 75 % : utilisateur non retenu dans la liste principale.

## 7. Exemple

Films = 90
Genres = 80
Acteurs = 85
Années = 70

Score = 0.40 × 90 + 0.30 × 80 + 0.20 × 85 + 0.10 × 70

Score = 84 %

Résultat : utilisateur compatible.

## 8. Cas particuliers à tester

- Aucun favori pour les deux utilisateurs.
- Un seul utilisateur possède des favoris.
- Aucun genre commun.
- Aucun acteur commun.
- Films avec années inconnues.
- Utilisateurs avec peu de films favoris.
- Deux utilisateurs ayant exactement les mêmes favoris.
