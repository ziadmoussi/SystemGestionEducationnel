package com.example.backend.academic.service;

import com.example.backend.academic.entity.Student;
import com.example.backend.academic.entity.Teacher;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.academic.repository.TeacherRepository;
import com.example.backend.authentification.entity.Utilisateur;
import com.example.backend.authentification.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserManagementService {

    private final UtilisateurRepository utilisateurRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    public List<Utilisateur> getAllUsers() {
        return utilisateurRepository.findAll();
    }

    public Optional<Student> getStudentProfile(Long userId) {
        return studentRepository.findByUtilisateurId(userId);
    }

    public Optional<Teacher> getTeacherProfile(Long userId) {
        return teacherRepository.findByUtilisateurId(userId);
    }

    @Transactional
    public void toggleUserActive(Long userId) {
        utilisateurRepository.findById(userId).ifPresent(user -> {
            user.setEstActif(!user.getEstActif());
            utilisateurRepository.save(user);
        });
    }

    @Transactional
    public Utilisateur createFullUser(Utilisateur user, String matricule) {
        // Encodage du mot de passe
        user.setMotDePasse(passwordEncoder.encode(user.getMotDePasse()));
        Utilisateur savedUser = utilisateurRepository.save(user);

        if (user.getRole() == Utilisateur.Role.STUDENT) {
            Student student = new Student();
            student.setUtilisateur(savedUser);
            student.setMatricule(matricule != null ? matricule : "STU-" + System.currentTimeMillis());
            studentRepository.save(student);
        } else if (user.getRole() == Utilisateur.Role.TEACHER) {
            Teacher teacher = new Teacher();
            teacher.setUtilisateur(savedUser);
            teacher.setDepartement(matricule != null ? matricule : "General"); // Use matricule as dept for now if
                                                                               // provided
            teacherRepository.save(teacher);
        }

        return savedUser;
    }

    @Transactional
    public void deleteUser(Long userId) {
        studentRepository.findByUtilisateurId(userId).ifPresent(studentRepository::delete);
        teacherRepository.findByUtilisateurId(userId).ifPresent(teacherRepository::delete);
        utilisateurRepository.deleteById(userId);
    }
}
