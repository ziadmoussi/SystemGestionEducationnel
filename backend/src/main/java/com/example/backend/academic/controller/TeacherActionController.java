package com.example.backend.academic.controller;

import com.example.backend.academic.entity.Teacher;
import com.example.backend.academic.repository.TeacherRepository;
import com.example.backend.academic.entity.Student;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.academic.entity.Classe;
import com.example.backend.academic.repository.ClasseRepository;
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
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/teacher")
@RequiredArgsConstructor
public class TeacherActionController {

    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;
    private final CourseResourceRepository resourceRepository;
    private final HomeworkRepository homeworkRepository;
    private final SubmissionRepository submissionRepository;
    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    @GetMapping("/dashboard-stats/{userId}")
    public ResponseEntity<?> getDashboardStats(@PathVariable Long userId) {
        Teacher teacher = teacherRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        long coursesCount = courseRepository.findByTeacherId(teacher.getId()).size();

        List<Homework> homeworks = homeworkRepository.findByTeacherId(teacher.getId());
        List<Long> hwIds = homeworks.stream().map(Homework::getId).collect(Collectors.toList());
        long pendingGrades = submissionRepository.findAll().stream()
                .filter(s -> hwIds.contains(s.getHomework().getId()) && s.getNote() == null)
                .count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("coursesCount", coursesCount);
        stats.put("pendingGrades", pendingGrades);
        stats.put("activeHomeworks", homeworks.size());
        stats.put("todayClasses", 4); // Mock for now

        return ResponseEntity.ok(stats);
    }

    // --- Course & Resources ---
    @GetMapping("/courses/{userId}")
    public List<Course> getMyCourses(@PathVariable Long userId) {
        Teacher teacher = teacherRepository.findByUtilisateurId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        return courseRepository.findByTeacherId(teacher.getId());
    }

    @PostMapping("/courses/{courseId}/resources")
    public CourseResource addResource(@PathVariable Long courseId, @RequestBody CourseResource resource) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        resource.setCourse(course);
        return resourceRepository.save(resource);
    }

    // --- Homework & Grading ---
    @PostMapping("/homeworks")
    public Homework createHomework(@RequestBody Homework homework) {
        return homeworkRepository.save(homework);
    }

    @GetMapping("/homeworks/{teacherId}/submissions")
    public List<Submission> getSubmissions(@PathVariable Long teacherId) {
        // Find all homeworks by this teacher, then all submissions for those homeworks
        List<Homework> homeworks = homeworkRepository.findByTeacherId(teacherId);
        List<Long> hwIds = homeworks.stream().map(Homework::getId).collect(Collectors.toList());
        return submissionRepository.findAll().stream()
                .filter(s -> hwIds.contains(s.getHomework().getId()))
                .collect(Collectors.toList());
    }

    @PatchMapping("/submissions/{submissionId}/grade")
    public Submission gradeSubmission(@PathVariable Long submissionId, @RequestBody Map<String, Object> gradeData) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        if (gradeData.containsKey("note")) {
            submission.setNote(Double.parseDouble(gradeData.get("note").toString()));
        }
        if (gradeData.containsKey("commentaire")) {
            submission.setCommentaire(gradeData.get("commentaire").toString());
        }

        return submissionRepository.save(submission);
    }

    // --- Attendance ---
    @GetMapping("/classes/{classId}/students")
    public List<Student> getStudentsByClass(@PathVariable Long classId) {
        return studentRepository.findAll().stream()
                .filter(s -> s.getClasse() != null && s.getClasse().getId().equals(classId))
                .collect(Collectors.toList());
    }

    @PostMapping("/attendance")
    public List<Attendance> markAttendance(@RequestBody List<Attendance> attendances) {
        return attendanceRepository.saveAll(attendances);
    }
}
