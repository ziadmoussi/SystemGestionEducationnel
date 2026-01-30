package com.example.backend.academic.controller;

import com.example.backend.academic.service.UserManagementService;
import com.example.backend.authentification.entity.Utilisateur;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AcademicUserController {

    private final UserManagementService userManagementService;

    @GetMapping
    public ResponseEntity<List<Utilisateur>> getAllUsers() {
        return ResponseEntity.ok(userManagementService.getAllUsers());
    }

    @PostMapping
    public ResponseEntity<Utilisateur> createUser(@RequestBody Map<String, String> userData) {
        Utilisateur user = new Utilisateur();
        user.setNomUtilisateur(userData.get("name"));
        user.setEmail(userData.get("email"));
        user.setRole(Utilisateur.Role.valueOf(userData.get("role")));
        user.setMotDePasse(userData.getOrDefault("password", "password123")); // Default password if none provided
        user.setEstActif(true);

        String matricule = userData.get("department"); // Using department field for matricule/dept info

        Utilisateur createdUser = userManagementService.createFullUser(user, matricule);
        return ResponseEntity.ok(createdUser);
    }

    @PatchMapping("/{id}/toggle-active")
    public ResponseEntity<Void> toggleUserStatus(@PathVariable Long id) {
        userManagementService.toggleUserActive(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userManagementService.deleteUser(id);
        return ResponseEntity.ok().build();
    }
}
