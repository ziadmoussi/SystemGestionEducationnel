package com.example.backend.academic.controller;

import com.example.backend.academic.entity.Student;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.attendance.entity.Attendance;
import com.example.backend.attendance.repository.AttendanceRepository;
import com.example.backend.course.entity.Course;
import com.example.backend.course.repository.CourseRepository;
import com.example.backend.course.entity.CourseResource;
import com.example.backend.course.repository.CourseResourceRepository;
import com.example.backend.homework.entity.Homework;
import com.example.backend.homework.repository.HomeworkRepository;
import com.example.backend.homework.entity.Submission;
import com.example.backend.homework.repository.SubmissionRepository;
import com.example.backend.academic.service.BulletinPdfService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentDataController {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final CourseResourceRepository resourceRepository;
    private final HomeworkRepository homeworkRepository;
    private final SubmissionRepository submissionRepository;
    private final AttendanceRepository attendanceRepository;
    private final BulletinPdfService bulletinPdfService;

    @GetMapping("/export-bulletin/{userId}")
    public ResponseEntity<byte[]> exportBulletin(@PathVariable Long userId) {
        Student student = studentRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        List<Course> courses = courseRepository.findByClasseId(student.getClasse().getId());
        byte[] pdfBytes = bulletinPdfService.genererBulletinPdf(student, courses);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=bulletin_" + student.getMatricule() + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }

    @GetMapping("/dashboard/{userId}")
    public ResponseEntity<?> getDashboardData(@PathVariable Long userId) {
        Student student = studentRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        if (student.getClasse() == null) {
            return ResponseEntity.ok(Map.of("message", "No class assigned"));
        }

        List<Course> courses = courseRepository.findByClasseId(student.getClasse().getId());
        List<Long> courseIds = courses.stream().map(Course::getId).collect(Collectors.toList());

        List<Homework> homeworks = homeworkRepository.findByCourseIdIn(courseIds);
        List<Attendance> attendances = attendanceRepository.findByStudentId(student.getId());

        Map<String, Object> data = new HashMap<>();
        data.put("courses", courses);
        data.put("homeworks", homeworks);
        data.put("attendances", attendances);
        data.put("classInfo", student.getClasse());

        return ResponseEntity.ok(data);
    }

    @GetMapping("/courses/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getCourses(@PathVariable Long userId) {
        Student student = studentRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (student.getClasse() == null)
            return ResponseEntity.ok(List.of());

        List<Course> courses = courseRepository.findByClasseId(student.getClasse().getId());
        List<Map<String, Object>> courseData = courses.stream().map(c -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", c.getId());
            map.put("name", c.getNom());
            map.put("teacher", c.getTeacher() != null ? c.getTeacher().getUtilisateur().getNomUtilisateur() : "N/A");
            map.put("description", c.getDescription());
            map.put("resources", resourceRepository.findByCourseId(c.getId()));
            return map;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(courseData);
    }

    @GetMapping("/homeworks/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getHomeworks(@PathVariable Long userId) {
        Student student = studentRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (student.getClasse() == null)
            return ResponseEntity.ok(List.of());

        List<Course> courses = courseRepository.findByClasseId(student.getClasse().getId());
        List<Long> courseIds = courses.stream().map(Course::getId).collect(Collectors.toList());
        List<Homework> homeworks = homeworkRepository.findByCourseIdIn(courseIds);

        List<Map<String, Object>> hwData = homeworks.stream().map(h -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", h.getId());
            map.put("title", h.getTitle());
            map.put("course", h.getCourse().getNom());
            map.put("deadline", h.getDueDate());
            map.put("description", h.getDescription());

            Optional<Submission> sub = submissionRepository.findByHomeworkIdAndStudentId(h.getId(), student.getId());
            map.put("status", sub.isPresent() ? (sub.get().getNote() != null ? "GRADED" : "SUBMITTED") : "PENDING");
            map.put("grade", sub.map(Submission::getNote).orElse(null));
            map.put("feedback", sub.map(Submission::getCommentaire).orElse(null));

            return map;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(hwData);
    }

    @GetMapping("/absences/{userId}")
    public ResponseEntity<List<Attendance>> getAbsences(@PathVariable Long userId) {
        Student student = studentRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return ResponseEntity.ok(attendanceRepository.findByStudentId(student.getId()));
    }
}
