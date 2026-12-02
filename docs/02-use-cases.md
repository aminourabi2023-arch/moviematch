# 02 - Diagramme des cas d'utilisation

## 1. Acteur : Utilisateur

L'utilisateur peut :

- S'inscrire avec ses informations personnelles.
- Se connecter et se déconnecter.
- Consulter et modifier son profil.
- Prendre une photo avec la caméra du téléphone.
- Consulter le catalogue des films.
- Rechercher un film et consulter ses détails.
- Ajouter un film à ses favoris.
- Retirer un film de ses favoris.
- Consulter sa playlist personnelle.
- Consulter les utilisateurs compatibles.
- Consulter le taux de compatibilité.

## 2. Acteur : Administrateur

L'administrateur peut :

- Se connecter.
- Ajouter un film au catalogue.
- Consulter la liste des utilisateurs.
- Désactiver un compte utilisateur.
- Réactiver un compte utilisateur.

## 3. Règles de gestion

- Chaque utilisateur possède un compte personnel.
- Chaque utilisateur possède sa propre playlist de favoris.
- Un utilisateur ne peut modifier que son propre profil et ses favoris.
- L'administrateur est responsable de la gestion du catalogue.
- La désactivation d'un utilisateur ne supprime pas ses données.
- Le matching compare plusieurs critères : films, genres, acteurs et années de sortie.
- Un utilisateur est considéré comme compatible si le score est strictement supérieur à 75 %.

## 4. Scénarios principaux

### Inscription

1. L'utilisateur ouvre l'application.
2. Il remplit le formulaire d'inscription.
3. Il ajoute une photo prise avec son téléphone.
4. Le système crée son compte.
5. L'utilisateur peut accéder à son profil.

### Gestion des favoris

1. L'utilisateur consulte le catalogue.
2. Il sélectionne un film.
3. Il ajoute le film à ses favoris.
4. Le système enregistre cette association dans son compte.

### Matching

1. L'utilisateur ouvre la section Matching.
2. Le système compare ses préférences avec celles des autres utilisateurs.
3. Le système calcule un score de compatibilité.
4. Les profils ayant un score supérieur à 75 % sont affichés.

### Administration

1. L'administrateur ouvre son espace.
2. Il consulte le catalogue ou la liste des utilisateurs.
3. Il peut ajouter un film ou désactiver un utilisateur.
4. Les données d'un utilisateur désactivé sont conservées.
