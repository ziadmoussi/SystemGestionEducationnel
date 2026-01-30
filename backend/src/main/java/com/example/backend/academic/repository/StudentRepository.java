package com.example.backend.academic.repository;

import com.example.backend.academic.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUtilisateurId(Long userId);

    Optional<Student> findByMatricule(String matricule);
}
