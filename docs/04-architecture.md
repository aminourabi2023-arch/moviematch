# 04 - Architecture technique

## 1. Présentation

MovieMatch est une application mobile permettant aux utilisateurs de gérer leurs films favoris et de découvrir d'autres utilisateurs ayant des goûts cinématographiques similaires.

L'application sera développée avec Ionic, Angular et TypeScript.

## 2. Technologies choisies

| Technologie | Utilisation |
|---|---|
| Ionic | Interface mobile |
| Angular | Structure de l'application |
| TypeScript | Langage de développement |
| Firebase Authentication | Inscription et connexion |
| Cloud Firestore | Stockage des données |
| Firebase Storage | Stockage des photos de profil |
| TMDB API | Catalogue et informations des films |
| Capacitor Camera | Capture de photo avec la caméra |
| Git et GitHub | Gestion des versions |


## 3. Architecture générale

```mermaid
flowchart TD
    USER[Utilisateur]
    APP[Application MovieMatch]
    AUTH[Firebase Authentication]
    DB[Cloud Firestore]
    STORAGE[Firebase Storage]
    TMDB[TMDB API]

    USER --> APP
    APP --> AUTH
    APP --> DB
    APP --> STORAGE
    APP --> TMDB
```

## 4. Organisation fonctionnelle

### Authentification

Firebase Authentication gère l inscription, la connexion et la déconnexion.

Les mots de passe ne sont pas stockés dans Cloud Firestore.

### Profil utilisateur

Le profil contient notamment :

- Prénom.
- Nom.
- Âge.
- Photo de profil.
- État du compte.

La photo est capturée avec la caméra du téléphone et stockée dans Firebase Storage.

### Catalogue des films

Les informations des films sont récupérées depuis TMDB API.

L administrateur peut ajouter un film au catalogue de l application.

### Favoris

Chaque utilisateur dispose de sa propre liste de films favoris.

Les favoris sont associés à l identifiant de leur propriétaire.

### Matching

Le module de matching compare les films favoris, les genres, les acteurs et les années de sortie.

Les utilisateurs ayant un score strictement supérieur à 75 % sont considérés comme compatibles.

### Administration

L administrateur peut consulter les utilisateurs et désactiver leurs comptes.

La désactivation ne supprime pas les données du compte.

## 5. Modèle conceptuel des données

Les principales collections prévues dans Cloud Firestore sont :

- `users` : profils et informations des utilisateurs.
- `movies` : catalogue des films.
- `favorites` : associations entre utilisateurs et films favoris.

Les informations d authentification restent gérées par Firebase Authentication.

## 6. Sécurité

- Un utilisateur ne peut consulter ou modifier que les données autorisées.
- Un utilisateur ne peut modifier que son propre profil et ses favoris.
- Les opérations d administration sont réservées aux administrateurs.
- Les règles de sécurité Firestore doivent être configurées et testées.
- Les clés et secrets ne doivent pas être publiés sur GitHub.

## 7. Remarque sur l implémentation

Ce document décrit l architecture cible. La configuration Firebase, les collections, les règles de sécurité et l intégration TMDB seront réalisées et vérifiées dans les prochaines phases du projet.
