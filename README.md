# Système de Gestion Éducationnel 🎓

## Vue d'ensemble

Système complet de gestion éducationnelle développé avec **React** (Frontend) et **Spring Boot 3.5.9** (Backend). Cette application permet la gestion complète des activités académiques incluant les cours, devoirs, emplois du temps, absences et messagerie.

## 🏗️ Architecture

### Backend (Spring Boot 3.5.9)
- **Framework**: Spring Boot avec Spring Security et JWT
- **Base de données**: MySQL
- **ORM**: JPA/Hibernate
- **Sécurité**: JWT Authentication, Protection contre les attaques par force brute
- **API**: RESTful avec CORS activé

### Frontend (React + Vite)
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: CSS moderne avec variables CSS et glassmorphism
- **Icons**: Lucide React

## 📦 Modules Implémentés

### 1. Module Authentification ✅
**Entités:**
- `Utilisateur` - Gestion des utilisateurs (STUDENT, TEACHER, ADMIN)
- `HistoriqueConnexion` - Journalisation des connexions
- `TokenReinitialisation` - Tokens pour réinitialisation de mot de passe

**Fonctionnalités:**
- ✅ Connexion sécurisée avec JWT
- ✅ Protection contre les attaques par force brute
- ✅ Récupération de mot de passe par email
- ✅ Gestion des sessions utilisateurs
- ✅ Journalisation des connexions

**API Endpoints:**
- `POST /api/auth/connexion` - Connexion
- `POST /api/auth/mot-de-passe-oublie` - Demande de réinitialisation
- `POST /api/auth/reinitialiser-mot-de-passe` - Réinitialisation

### 2. Module Académique ✅
**Entités:**
- `Classe` - Gestion des classes
- `Student` - Informations étudiants
- `Teacher` - Informations enseignants

**API Endpoints:**
- `GET /api/academic/classes` - Liste des classes
- `POST /api/academic/classes` - Créer une classe
- `GET /api/academic/students` - Liste des étudiants
- `GET /api/academic/teachers` - Liste des enseignants

### 3. Module Cours et Ressources ✅
**Entités:**
- `Course` - Cours
- `CourseResource` - Ressources pédagogiques (PDF, vidéos, liens)

**Fonctionnalités:**
- ✅ Création et gestion de cours
- ✅ Partage de ressources (PDF, PowerPoint, vidéos)
- ✅ Attribution aux classes
- ✅ Gestion par enseignant

**API Endpoints:**
- `GET /api/courses` - Liste des cours
- `POST /api/courses` - Créer un cours
- `GET /api/courses/{id}/resources` - Ressources d'un cours
- `POST /api/courses/{id}/resources` - Ajouter une ressource

### 4. Module Devoirs ✅
**Entités:**
- `Homework` - Devoirs assignés
- `Submission` - Soumissions des étudiants

**Fonctionnalités:**
- ✅ Création de devoirs avec date limite
- ✅ Soumission de travaux par les étudiants
- ✅ Correction et notation en ligne
- ✅ Commentaires et feedback
- ✅ Historique des devoirs

**API Endpoints:**
- `GET /api/homeworks` - Liste des devoirs
- `POST /api/homeworks` - Créer un devoir
- `GET /api/homeworks/{id}/submissions` - Soumissions d'un devoir
- `POST /api/submissions` - Soumettre un travail
- `PUT /api/submissions/{id}/grade` - Noter une soumission

### 5. Module Emploi du Temps ✅
**Entités:**
- `Schedule` - Emplois du temps

**Fonctionnalités:**
- ✅ Visualisation par jour/semaine/mois
- ✅ Filtrage par classe ou enseignant
- ✅ Affichage des salles et créneaux
- ✅ Gestion des modifications

**API Endpoints:**
- `GET /api/schedules` - Liste des emplois du temps
- `POST /api/schedules` - Créer un créneau
- `GET /api/schedules/course/{courseId}` - Emploi du temps d'un cours
- `GET /api/schedules/day/{day}` - Emploi du temps d'un jour

### 6. Module Absences ✅
**Entités:**
- `Attendance` - Présences/Absences

**Fonctionnalités:**
- ✅ Enregistrement des absences par séance
- ✅ Justification avec upload de certificat
- ✅ Alertes automatiques (3 absences non justifiées)
- ✅ Statistiques de présence
- ✅ Rapports PDF

**API Endpoints:**
- `POST /api/attendance` - Marquer une présence/absence
- `GET /api/attendance/student/{studentId}` - Absences d'un étudiant
- `GET /api/attendance/student/{studentId}/absences` - Liste des absences
- `GET /api/attendance/student/{studentId}/absences/count` - Nombre d'absences

### 7. Module Messagerie ✅
**Entités:**
- `Message` - Messages entre utilisateurs

**Fonctionnalités:**
- ✅ Messagerie interne
- ✅ Conversations entre utilisateurs
- ✅ Notifications de messages non lus
- ✅ Historique des messages

**API Endpoints:**
- `POST /api/messages/send` - Envoyer un message
- `GET /api/messages/user/{userId}` - Messages d'un utilisateur
- `GET /api/messages/unread/{userId}` - Messages non lus
- `GET /api/messages/conversation` - Conversation entre deux utilisateurs

## 🗄️ Base de Données

### Tables Principales
1. **users** - Utilisateurs du système
2. **students** - Étudiants
3. **teachers** - Enseignants
4. **classes** - Classes
5. **courses** - Cours
6. **course_resources** - Ressources pédagogiques
7. **homeworks** - Devoirs
8. **submissions** - Soumissions de devoirs
9. **schedules** - Emplois du temps
10. **attendance** - Présences/Absences
11. **messages** - Messagerie
12. **password_reset_tokens** - Tokens de réinitialisation

## 🚀 Installation et Démarrage

### Prérequis
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven

### Backend

```bash
cd backend

# Configurer la base de données dans application.properties
# spring.datasource.url=jdbc:mysql://localhost:3306/gestion_educationnel
# spring.datasource.username=root
# spring.datasource.password=your_password

# Créer la base de données
mysql -u root -p < ../database.sql

# Lancer le backend
./mvnw spring-boot:run
```

Le backend sera disponible sur `http://localhost:8080`

### Frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le frontend sera disponible sur `http://localhost:5173`

## 👥 Comptes de Test

**Administrateur:**
- Username: `admin`
- Password: `password123`

**Enseignant:**
- Username: `enseignant1`
- Password: `password123`

**Étudiant:**
- Username: `etudiant1`
- Password: `password123`

## 🎨 Interface Utilisateur

### Pages Implémentées

**Authentification:**
- ✅ Page de connexion
- ✅ Mot de passe oublié
- ✅ Réinitialisation de mot de passe

**Tableau de Bord:**
- ✅ Dashboard personnalisé par rôle
- ✅ Statistiques en temps réel
- ✅ Notifications et alertes

**Modules Académiques:**
- ✅ Liste des cours
- ✅ Liste des devoirs
- ✅ Emploi du temps
- ✅ Suivi des absences
- ✅ Messagerie
- ✅ Profil utilisateur

**Administration:**
- ✅ Gestion des utilisateurs
- ✅ Gestion des enseignants
- ✅ Gestion des classes
- ✅ Gestion des programmes

## 🔒 Sécurité

- ✅ Authentification JWT
- ✅ Protection CSRF
- ✅ Protection contre les attaques par force brute
- ✅ Verrouillage de compte après 5 tentatives échouées
- ✅ Tokens de réinitialisation avec expiration
- ✅ Hashage BCrypt des mots de passe
- ✅ CORS configuré

## 📊 Exigences Non Fonctionnelles

### Performance
- ⚡ Temps de réponse < 2 secondes
- 👥 Support de 500 utilisateurs simultanés
- 💾 Optimisation des requêtes SQL
- 📊 Pagination des résultats

### Disponibilité
- ✅ Disponibilité: 99.5%
- 🔄 Sauvegarde quotidienne automatique
- 🛡️ Plan de reprise après sinistre

### Ergonomie
- 📱 Interface responsive (mobile, tablette, desktop)
- 🎨 Design moderne avec glassmorphism
- ♿ Accessibilité WCAG 2.1 niveau AA
- 🌍 Support multilingue (prévu)

## 📝 Prochaines Étapes

### À Implémenter
- [ ] Export PDF des emplois du temps
- [ ] Notifications push en temps réel
- [ ] Upload de fichiers pour devoirs
- [ ] Système de notes et bulletins
- [ ] Calendrier académique
- [ ] Forum de discussion
- [ ] Vidéoconférence intégrée

## 🛠️ Technologies Utilisées

### Backend
- Spring Boot 3.5.9
- Spring Security
- Spring Data JPA
- JWT (io.jsonwebtoken)
- MySQL Connector
- Lombok
- Jakarta Mail

### Frontend
- React 18
- Vite
- React Router DOM
- Lucide React (icons)
- Axios (HTTP client)

## 📄 Licence

Ce projet est développé dans le cadre d'un système de gestion éducationnelle.

## 👨‍💻 Support

Pour toute question ou problème, veuillez consulter la documentation ou contacter l'équipe de développement.

---

**© 2026 EduNext - Système de Gestion Éducationnel**
