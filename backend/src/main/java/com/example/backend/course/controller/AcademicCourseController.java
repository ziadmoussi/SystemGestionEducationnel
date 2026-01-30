package com.example.backend.course.controller;

import com.example.backend.course.entity.Course;
import com.example.backend.course.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/programs")
@RequiredArgsConstructor
public class AcademicCourseController {

    private final CourseRepository courseRepository;

    @GetMapping
    public List<Course> getAllPrograms() {
        return courseRepository.findAll();
    }

    @PostMapping
    public Course createProgram(@RequestBody Course program) {
        return courseRepository.save(program);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProgram(@PathVariable Long id) {
        courseRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
