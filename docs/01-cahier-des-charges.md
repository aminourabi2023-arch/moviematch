# 01 - Cahier des charges

## 1. Présentation du projet

MovieMatch est une application mobile de gestion des films.
Elle permet aux utilisateurs de consulter un catalogue de films,
de créer leurs listes de favoris et de découvrir des personnes
ayant des goûts cinématographiques similaires.

## 2. Objectifs

- Faciliter la recherche de films.
- Permettre la gestion des films favoris.
- Gérer les comptes des utilisateurs.
- Proposer un système de matching intelligent.
- Fournir une interface d'administration.

## 3. Acteurs

### 3.1 Utilisateur

L'utilisateur peut :

- S'inscrire.
- Se connecter et se déconnecter.
- Saisir son nom, prénom et âge.
- Prendre une photo avec la caméra du téléphone.
- Consulter et modifier son profil.
- Consulter le catalogue des films.
- Rechercher un film.
- Consulter les détails d'un film.
- Ajouter un film aux favoris.
- Retirer un film des favoris.
- Consulter les utilisateurs compatibles.

### 3.2 Administrateur

L'administrateur peut :

- Se connecter à son compte administrateur.
- Ajouter des films au catalogue.
- Consulter la liste des utilisateurs.
- Désactiver un utilisateur.
- Réactiver un utilisateur.

La désactivation ne supprime jamais le compte de l'utilisateur.

## 4. Exigences fonctionnelles

### Authentification

Chaque utilisateur possède un compte personnel.
L'authentification est assurée par Firebase Authentication.

### Gestion du profil

Le profil contient :
- Prénom
- Nom
- Âge
- Adresse e-mail
- Photo de profil
- Rôle
- État du compte

La photo est prise à l'aide de la caméra du téléphone
et stockée dans Firebase Storage.

### Gestion des films

Le catalogue initial utilise l'API TMDB.
L'administrateur peut ajouter des films au catalogue Firestore.

### Gestion des favoris

Chaque utilisateur possède sa propre liste de films favoris.
Un utilisateur ne peut modifier que ses propres favoris.

### Matching

Le système compare les préférences de deux utilisateurs
à partir des critères suivants :

- Films favoris communs.
- Genres cinématographiques.
- Acteurs.
- Années de sortie.

Le score final est calculé sur 100.
Les utilisateurs affichés dans les résultats doivent avoir
un score strictement supérieur à 75%.

### Administration

L'administrateur peut désactiver ou réactiver un compte.
Un compte désactivé ne peut pas accéder aux fonctionnalités
protégées de l'application.

## 5. Exigences non fonctionnelles

- Interface responsive et adaptée aux mobiles.
- Navigation simple.
- Protection des données personnelles.
- Sécurisation des accès Firebase.
- Code organisé en modules et services.
- Gestion des erreurs.
- Bonne expérience utilisateur.

## 6. Technologies

- Ionic + Angular
- TypeScript
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- TMDB API
- Capacitor Camera
- GitHub

## 7. Limites du projet

Le catalogue de départ dépend des données accessibles
via TMDB API.

Les données personnelles sont gérées par Firebase.
Le système de matching repose sur les préférences
cinématographiques enregistrées dans l'application.
