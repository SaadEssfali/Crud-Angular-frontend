# Crud Frontend – Angular

Interface web de gestion d'employés (CRUD) développée avec Angular 18 et Bootstrap. Elle consomme l'API REST Spring Boot du dépôt [Crud-bakcend-springboot](https://github.com/SaadEssfali/Crud-bakcend-springboot).

![Angular](https://img.shields.io/badge/Angular-18-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## Fonctionnalités

- Affichage de la liste des employés dans un tableau (ID, prénom, nom, email)
- Ajout d'un employé via un formulaire réactif avec validation (champs obligatoires, format email)
- Modification d'un employé depuis une fenêtre modale pré-remplie
- Suppression d'un employé avec modale de confirmation
- Messages de succès temporaires après modification ou suppression
- Formulaire de modification autonome (par identifiant)

## Stack technique

| Élément | Version / détail |
|---|---|
| Framework | Angular 18 (architecture à base de `NgModule`) |
| Langage | TypeScript ~5.4 |
| Formulaires | Reactive Forms (`FormBuilder`, `Validators`) |
| HTTP | `HttpClient` + RxJS 7.8 |
| UI | Bootstrap 5.3.3 (npm) ; Bootstrap 4.3.1 + jQuery chargés par CDN dans `index.html` pour les modales |
| Tests | Karma + Jasmine (fichiers `.spec.ts` générés) |

## Architecture

```
src/app/
├── app.module.ts                 # Module racine (HttpClientModule, ReactiveFormsModule)
├── app.component.html            # Page unique : liste + ajout + modification
├── employee.model.ts             # Modèle Employee (id, nom, prenom, email)
├── employee.service.ts           # Appels HTTP vers l'API Spring Boot
├── employee-list/                # Tableau, modales d'édition et de suppression
├── employe-add/                  # Formulaire d'ajout
└── employe-update/               # Formulaire de modification par ID
```

### Appels API (`employee.service.ts`)

URL de base : `http://localhost:8080`

| Méthode du service | Requête |
|---|---|
| `getAllEmployees()` | `GET /employees` |
| `getEmployeeById(id)` | `GET /employees/employee/{id}` |
| `createEmployee(employee)` | `POST /employees/add` |
| `updateEmployee(id, employee)` | `PUT /employees/employeeupdate/{id}` |
| `deleteEmployee(id)` | `DELETE /employees/employeedelete/{id}` |

## Prérequis

- Node.js et npm (version compatible avec Angular 18)
- Angular CLI 18 (facultatif, `npx ng` fonctionne aussi)
- Le backend [Crud-bakcend-springboot](https://github.com/SaadEssfali/Crud-bakcend-springboot) démarré sur `http://localhost:8080`

## Installation et lancement

```bash
git clone https://github.com/SaadEssfali/Crud-Angular-frontend.git
cd Crud-Angular-frontend
npm install
npm start          # équivalent à ng serve
```

L'application est accessible sur `http://localhost:4200`. Le backend autorise explicitement cette origine (CORS).

Autres scripts disponibles :

```bash
npm run build      # build de production dans dist/springbootangular
npm run watch      # build en mode développement avec rechargement
npm test           # tests unitaires (Karma)
```

## Pistes d'amélioration

- Externaliser l'URL de l'API dans les fichiers `environment`
- Utiliser le routage Angular (routes vides actuellement) pour séparer liste, ajout et modification
- Unifier la version de Bootstrap (npm 5.3 vs CDN 4.3) et remplacer les modales jQuery par une solution Angular
- Rafraîchir la liste après un ajout sans rechargement de page

## Auteur

**Saad Essfali** – [github.com/SaadEssfali](https://github.com/SaadEssfali)
