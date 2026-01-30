# Guide de Démarrage Rapide 🚀

## Configuration Initiale

### 1. Prérequis

Assurez-vous d'avoir installé:
- ✅ **Java 17 ou supérieur** - [Télécharger](https://www.oracle.com/java/technologies/downloads/)
- ✅ **Node.js 18 ou supérieur** - [Télécharger](https://nodejs.org/)
- ✅ **MySQL 8.0 ou supérieur** - [Télécharger](https://dev.mysql.com/downloads/)
- ✅ **Maven** (inclus avec Java)

### 2. Configuration de la Base de Données

#### Étape 1: Créer la base de données

```bash
# Connectez-vous à MySQL
mysql -u root -p

# Créez la base de données
CREATE DATABASE gestion_educationnel;

# Quittez MySQL
exit;
```

#### Étape 2: Importer le schéma

```bash
# Depuis le dossier racine du projet
mysql -u root -p gestion_educationnel < database.sql
```

#### Étape 3: Configurer les identifiants

Éditez `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=VOTRE_MOT_DE_PASSE_MYSQL
```

### 3. Configuration de l'Email (Optionnel)

Pour activer la récupération de mot de passe par email:

1. Créez un compte Gmail ou utilisez un compte existant
2. Activez l'authentification à deux facteurs
3. Générez un "Mot de passe d'application" (16 caractères)
4. Modifiez `application.properties`:

```properties
spring.mail.username=votre.email@gmail.com
spring.mail.password=votre_mot_de_passe_application
```

---

## Démarrage du Backend

### Option 1: Avec Maven (Recommandé)

```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```

### Option 2: Avec votre IDE

1. Ouvrez le projet `backend` dans IntelliJ IDEA ou Eclipse
2. Attendez que Maven télécharge les dépendances
3. Exécutez `BackendApplication.java`

### Vérification

Le backend devrait démarrer sur `http://localhost:8081`

Testez avec:
```bash
curl http://localhost:8081/api/auth/test
```

---

## Démarrage du Frontend

### Installation des dépendances

```bash
cd frontend
npm install
```

### Lancement du serveur de développement

```bash
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`

---

## Premier Test

### 1. Accédez à l'application

Ouvrez votre navigateur et allez sur `http://localhost:5173`

### 2. Connectez-vous

Utilisez un des comptes de test:

**Administrateur:**
- Username: `admin`
- Password: `password123`

**Enseignant:**
- Username: `enseignant1`
- Password: `password123`

**Étudiant:**
- Username: `etudiant1`
- Password: `password123`

### 3. Explorez les fonctionnalités

- 📊 **Dashboard** - Vue d'ensemble personnalisée
- 📚 **Cours** - Gestion des cours et ressources
- 📝 **Devoirs** - Création et soumission de devoirs
- 📅 **Emploi du Temps** - Visualisation des horaires
- ✅ **Absences** - Suivi des présences
- 💬 **Messages** - Messagerie interne

---

## Résolution des Problèmes Courants

### Backend ne démarre pas

**Problème:** Erreur de connexion à MySQL
```
Solution:
1. Vérifiez que MySQL est démarré
2. Vérifiez les identifiants dans application.properties
3. Vérifiez que la base de données existe
```

**Problème:** Port 8081 déjà utilisé
```
Solution:
Modifiez le port dans application.properties:
server.port=8082
```

### Frontend ne se connecte pas au backend

**Problème:** CORS Error
```
Solution:
Le backend est configuré pour accepter les requêtes de localhost:5173
Si vous utilisez un autre port, modifiez la configuration CORS dans ConfigurationSecurite.java
```

**Problème:** Network Error
```
Solution:
1. Vérifiez que le backend est démarré
2. Vérifiez l'URL de l'API dans le frontend
3. Vérifiez votre pare-feu
```

### Base de données

**Problème:** Tables non créées
```
Solution:
1. Vérifiez que spring.jpa.hibernate.ddl-auto=update dans application.properties
2. Ou importez manuellement le schéma: mysql -u root -p gestion_educationnel < database.sql
```

---

## Structure du Projet

```
Gestion_Educationnel-main/
├── backend/                    # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/example/backend/
│   │   │   │       ├── authentification/
│   │   │   │       ├── academic/
│   │   │   │       ├── course/
│   │   │   │       ├── homework/
│   │   │   │       ├── schedule/
│   │   │   │       ├── attendance/
│   │   │   │       ├── messaging/
│   │   │   │       └── config/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── authentification/
│   │   │   ├── dashboard/
│   │   │   ├── academic/
│   │   │   └── admin/
│   │   ├── shared/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── database.sql               # Schéma de base de données
├── README.md                  # Documentation principale
├── API_DOCUMENTATION.md       # Documentation API
└── QUICK_START.md            # Ce guide
```

---

## Commandes Utiles

### Backend

```bash
# Nettoyer et compiler
./mvnw clean install

# Démarrer l'application
./mvnw spring-boot:run

# Exécuter les tests
./mvnw test

# Créer un JAR exécutable
./mvnw package
```

### Frontend

```bash
# Installer les dépendances
npm install

# Démarrer en mode développement
npm run dev

# Créer un build de production
npm run build

# Prévisualiser le build de production
npm run preview
```

### Base de Données

```bash
# Se connecter à MySQL
mysql -u root -p

# Sauvegarder la base de données
mysqldump -u root -p gestion_educationnel > backup.sql

# Restaurer la base de données
mysql -u root -p gestion_educationnel < backup.sql

# Voir les tables
mysql -u root -p -e "USE gestion_educationnel; SHOW TABLES;"
```

---

## Prochaines Étapes

1. ✅ **Testez toutes les fonctionnalités** avec les comptes de test
2. 📝 **Créez vos propres utilisateurs** via l'interface admin
3. 📚 **Ajoutez des cours** et des ressources
4. 📝 **Créez des devoirs** et testez les soumissions
5. 📅 **Configurez l'emploi du temps**
6. ✅ **Marquez des présences/absences**
7. 💬 **Testez la messagerie**

---

## Support et Documentation

- 📖 **README.md** - Vue d'ensemble du projet
- 📡 **API_DOCUMENTATION.md** - Documentation complète de l'API
- 🐛 **Issues** - Signalez les bugs ou demandez des fonctionnalités

---

## Conseils de Développement

### Pour le Backend

1. **Activer le hot reload** avec Spring Boot DevTools (déjà inclus)
2. **Utiliser Postman** pour tester les API endpoints
3. **Consulter les logs** dans la console pour le débogage

### Pour le Frontend

1. **React DevTools** - Extension Chrome/Firefox recommandée
2. **Hot Module Replacement** - Activé par défaut avec Vite
3. **Console du navigateur** - Pour voir les erreurs JavaScript

---

**🎉 Félicitations! Votre système de gestion éducationnelle est prêt à l'emploi!**

Pour toute question, consultez la documentation ou contactez l'équipe de développement.

---

**© 2026 EduNext - Système de Gestion Éducationnel**
