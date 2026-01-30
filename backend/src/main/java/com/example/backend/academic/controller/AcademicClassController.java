package com.example.backend.academic.controller;

import com.example.backend.academic.entity.Classe;
import com.example.backend.academic.repository.ClasseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/classes")
@RequiredArgsConstructor
public class AcademicClassController {

    private final ClasseRepository classeRepository;

    @GetMapping
    public List<Classe> getAllClasses() {
        return classeRepository.findAll();
    }

    @PostMapping
    public Classe createClasse(@RequestBody Classe classe) {
        if (classe.getAnneeAcademique() == null) {
            classe.setAnneeAcademique("2025-2026");
        }
        return classeRepository.save(classe);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClasse(@PathVariable Long id) {
        classeRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
