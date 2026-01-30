# API Documentation - Système de Gestion Éducationnel

## Base URL
```
http://localhost:8080/api
```

## Authentication

Toutes les routes (sauf `/auth/*`) nécessitent un token JWT dans le header:
```
Authorization: Bearer <token>
```

---

## 📌 Module Authentification

### POST /auth/connexion
Connexion utilisateur

**Request Body:**
```json
{
  "nomUtilisateur": "admin",
  "motDePasse": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "utilisateur": {
    "id": 1,
    "nomUtilisateur": "admin",
    "email": "admin@gestioneducationnel.com",
    "role": "ADMIN"
  }
}
```

### POST /auth/mot-de-passe-oublie
Demande de réinitialisation de mot de passe

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

### POST /auth/reinitialiser-mot-de-passe
Réinitialiser le mot de passe

**Request Body:**
```json
{
  "token": "reset-token",
  "nouveauMotDePasse": "newPassword123"
}
```

---

## 📚 Module Cours

### GET /courses
Liste tous les cours

**Response:**
```json
[
  {
    "id": 1,
    "nom": "Mathématiques",
    "description": "Cours de mathématiques avancées",
    "teacher": {
      "id": 1,
      "departement": "Sciences"
    },
    "classe": {
      "id": 1,
      "nom": "Terminale S"
    }
  }
]
```

### POST /courses
Créer un nouveau cours

**Request Body:**
```json
{
  "nom": "Physique",
  "description": "Cours de physique",
  "teacherId": 1,
  "classId": 1
}
```

### GET /courses/{id}
Détails d'un cours

### PUT /courses/{id}
Modifier un cours

### DELETE /courses/{id}
Supprimer un cours

### GET /courses/{id}/resources
Liste des ressources d'un cours

**Response:**
```json
[
  {
    "id": 1,
    "titre": "Chapitre 1 - Introduction",
    "typeFichier": "PDF",
    "urlFichier": "https://example.com/file.pdf",
    "datePublication": "2026-01-26T10:00:00"
  }
]
```

### POST /courses/{id}/resources
Ajouter une ressource à un cours

**Request Body:**
```json
{
  "titre": "Exercices Chapitre 1",
  "typeFichier": "PDF",
  "urlFichier": "https://example.com/exercises.pdf"
}
```

---

## 📝 Module Devoirs

### GET /homeworks
Liste tous les devoirs

**Query Parameters:**
- `teacherId` (optional): Filtrer par enseignant
- `classId` (optional): Filtrer par classe

**Response:**
```json
[
  {
    "id": 1,
    "title": "Devoir Maison #1",
    "description": "Résoudre les exercices 1 à 10",
    "dueDate": "2026-02-01T23:59:59",
    "course": {
      "id": 1,
      "nom": "Mathématiques"
    },
    "teacher": {
      "id": 1
    }
  }
]
```

### POST /homeworks
Créer un nouveau devoir

**Request Body:**
```json
{
  "title": "Devoir Maison #2",
  "description": "Exercices sur les dérivées",
  "dueDate": "2026-02-15T23:59:59",
  "courseId": 1,
  "teacherId": 1
}
```

### GET /homeworks/{id}/submissions
Liste des soumissions pour un devoir

**Response:**
```json
[
  {
    "id": 1,
    "homework": { "id": 1 },
    "student": {
      "id": 1,
      "matricule": "STU001"
    },
    "urlFichier": "https://example.com/submission.pdf",
    "dateSoumission": "2026-01-30T14:30:00",
    "note": 18.5,
    "commentaire": "Excellent travail!"
  }
]
```

### POST /submissions
Soumettre un devoir

**Request Body:**
```json
{
  "homeworkId": 1,
  "studentId": 1,
  "urlFichier": "https://example.com/my-work.pdf"
}
```

### PUT /submissions/{id}/grade
Noter une soumission

**Request Body:**
```json
{
  "note": 18.5,
  "commentaire": "Très bon travail, continuez ainsi!"
}
```

---

## 📅 Module Emploi du Temps

### GET /schedules
Liste tous les emplois du temps

**Response:**
```json
[
  {
    "id": 1,
    "course": {
      "id": 1,
      "nom": "Mathématiques"
    },
    "jourSemaine": "LUNDI",
    "heureDebut": "08:00:00",
    "heureFin": "10:00:00",
    "salle": "A101"
  }
]
```

### POST /schedules
Créer un créneau

**Request Body:**
```json
{
  "courseId": 1,
  "jourSemaine": "LUNDI",
  "heureDebut": "08:00:00",
  "heureFin": "10:00:00",
  "salle": "A101"
}
```

**Jours valides:** LUNDI, MARDI, MERCREDI, JEUDI, VENDREDI, SAMEDI, DIMANCHE

### GET /schedules/course/{courseId}
Emploi du temps d'un cours

### GET /schedules/day/{day}
Emploi du temps d'un jour

**Example:** `/schedules/day/LUNDI`

### PUT /schedules/{id}
Modifier un créneau

### DELETE /schedules/{id}
Supprimer un créneau

---

## ✅ Module Absences

### POST /attendance
Marquer une présence/absence

**Request Body:**
```json
{
  "studentId": 1,
  "courseId": 1,
  "dateSeance": "2026-01-26",
  "status": "ABSENT",
  "justificationUrl": null
}
```

**Status valides:** PRESENT, ABSENT, RETARD, JUSTIFIE

### GET /attendance/student/{studentId}
Liste des présences/absences d'un étudiant

**Response:**
```json
[
  {
    "id": 1,
    "student": { "id": 1 },
    "course": { "id": 1, "nom": "Mathématiques" },
    "dateSeance": "2026-01-26",
    "status": "ABSENT",
    "justificationUrl": null
  }
]
```

### GET /attendance/course/{courseId}
Liste des présences pour un cours

### GET /attendance/student/{studentId}/course/{courseId}
Présences d'un étudiant pour un cours spécifique

### GET /attendance/student/{studentId}/absences
Liste des absences d'un étudiant

### GET /attendance/student/{studentId}/absences/count
Nombre d'absences non justifiées

**Response:**
```json
5
```

### PUT /attendance/{id}
Modifier une présence (ex: justifier une absence)

**Request Body:**
```json
{
  "status": "JUSTIFIE",
  "justificationUrl": "https://example.com/medical-certificate.pdf"
}
```

### DELETE /attendance/{id}
Supprimer un enregistrement de présence

---

## 💬 Module Messagerie

### POST /messages/send
Envoyer un message

**Request Body:**
```json
{
  "senderId": 1,
  "receiverId": 2,
  "content": "Bonjour, pouvez-vous m'aider avec l'exercice 5?"
}
```

**Response:**
```json
{
  "id": 1,
  "sender": { "id": 1, "nomUtilisateur": "etudiant1" },
  "receiver": { "id": 2, "nomUtilisateur": "enseignant1" },
  "content": "Bonjour, pouvez-vous m'aider avec l'exercice 5?",
  "dateEnvoi": "2026-01-26T15:30:00",
  "lu": false
}
```

### GET /messages/user/{userId}
Tous les messages d'un utilisateur

### GET /messages/unread/{userId}
Messages non lus

**Response:**
```json
[
  {
    "id": 2,
    "sender": { "id": 2 },
    "receiver": { "id": 1 },
    "content": "Bien sûr, voici l'explication...",
    "dateEnvoi": "2026-01-26T15:35:00",
    "lu": false
  }
]
```

### GET /messages/conversation
Conversation entre deux utilisateurs

**Query Parameters:**
- `user1Id`: ID du premier utilisateur
- `user2Id`: ID du deuxième utilisateur

**Example:** `/messages/conversation?user1Id=1&user2Id=2`

### PUT /messages/{messageId}/read
Marquer un message comme lu

### DELETE /messages/{messageId}
Supprimer un message

---

## 👥 Module Académique

### GET /academic/classes
Liste des classes

**Response:**
```json
[
  {
    "id": 1,
    "nom": "Terminale S",
    "niveau": "Terminale",
    "anneeAcademique": "2025-2026"
  }
]
```

### POST /academic/classes
Créer une classe

**Request Body:**
```json
{
  "nom": "Première ES",
  "niveau": "Première",
  "anneeAcademique": "2025-2026"
}
```

### GET /academic/students
Liste des étudiants

**Response:**
```json
[
  {
    "id": 1,
    "user": {
      "id": 3,
      "nomUtilisateur": "etudiant1",
      "email": "etudiant1@example.com"
    },
    "classe": {
      "id": 1,
      "nom": "Terminale S"
    },
    "matricule": "STU001"
  }
]
```

### GET /academic/teachers
Liste des enseignants

**Response:**
```json
[
  {
    "id": 1,
    "user": {
      "id": 2,
      "nomUtilisateur": "enseignant1",
      "email": "enseignant1@example.com"
    },
    "departement": "Sciences",
    "specialisation": "Mathématiques"
  }
]
```

---

## 🔐 Codes d'Erreur

| Code | Description |
|------|-------------|
| 200 | Succès |
| 201 | Créé avec succès |
| 400 | Requête invalide |
| 401 | Non authentifié |
| 403 | Accès refusé |
| 404 | Ressource non trouvée |
| 409 | Conflit (ex: email déjà utilisé) |
| 500 | Erreur serveur |

## 📝 Notes

- Tous les timestamps sont en format ISO 8601
- Les dates sont au format `YYYY-MM-DD`
- Les heures sont au format `HH:mm:ss`
- Les tokens JWT expirent après 24 heures
- Le compte est verrouillé après 5 tentatives de connexion échouées

---

**© 2026 EduNext - API Documentation**
