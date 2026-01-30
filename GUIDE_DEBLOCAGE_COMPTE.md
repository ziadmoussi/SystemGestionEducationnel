# 🔓 Guide de Déblocage Manuel des Comptes Utilisateurs

Si un utilisateur (ou vous-même) est bloqué suite à trop de tentatives de connexion échouées (Protection Force Brute), vous pouvez le débloquer immédiatement en intervenant sur la base de données.

## 📋 La Commande SQL Magique

Pour débloquer un compte, il faut réinitialiser deux colonnes :
1. `date_deblocage` : Mettre à `NULL`.
2. `tentatives_echouees` : Remettre à `0`.

### Syntaxe Générale

```sql
UPDATE users 
SET date_deblocage = NULL, tentatives_echouees = 0 
WHERE nom_utilisateur = 'LE_NOM_UTILISATEUR';
```

---

## 🚀 Exemples Pratiques

### 1. Débloquer l'administrateur
```sql
UPDATE users 
SET date_deblocage = NULL, tentatives_echouees = 0 
WHERE nom_utilisateur = 'admin';
```

### 2. Débloquer l'enseignant
```sql
UPDATE users 
SET date_deblocage = NULL, tentatives_echouees = 0 
WHERE nom_utilisateur = 'enseignant1';
```

### 3. Débloquer l'étudiant
```sql
UPDATE users 
SET date_deblocage = NULL, tentatives_echouees = 0 
WHERE nom_utilisateur = 'etudiant1';
```

### 4. Débloquer TOUT LE MONDE d'un coup
⚠️ À utiliser avec précaution.
```sql
UPDATE users 
SET date_deblocage = NULL, tentatives_echouees = 0;
```

---

## 💻 Comment exécuter la commande ?

Vous pouvez exécuter ces commandes directement depuis votre terminal VS Code :

**Exemple pour débloquer 'admin' :**
```bash
mysql -u root -D gestion_educationnel -e "UPDATE users SET date_deblocage = NULL, tentatives_echouees = 0 WHERE nom_utilisateur = 'admin';"
```
