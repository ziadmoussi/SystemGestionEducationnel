package com.example.backend.admin.controller;

import com.example.backend.academic.repository.ClasseRepository;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.academic.repository.TeacherRepository;
import com.example.backend.course.repository.CourseRepository;
import com.example.backend.authentification.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/stats")
@RequiredArgsConstructor
public class AdminStatsController {

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final ClasseRepository classeRepository;
    private final CourseRepository courseRepository;
    private final UtilisateurRepository userRepository;

    @GetMapping
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentRepository.count());
        stats.put("totalTeachers", teacherRepository.count());
        stats.put("totalClasses", classeRepository.count());
        stats.put("totalCourses", courseRepository.count());
        stats.put("activeUsers", userRepository.count());
        return stats;
    }
}
