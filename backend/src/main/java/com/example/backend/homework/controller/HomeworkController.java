package com.example.backend.homework.controller;

import com.example.backend.homework.entity.Homework;
import com.example.backend.homework.entity.Submission;
import com.example.backend.homework.service.HomeworkManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/homeworks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class HomeworkController {

    private final HomeworkManagementService homeworkService;

    @GetMapping
    public ResponseEntity<List<Homework>> getAllHomeworks() {
        List<Homework> homeworks = homeworkService.getAllHomeworks();
        return ResponseEntity.ok(homeworks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Homework> getHomeworkById(@PathVariable Long id) {
        Homework homework = homeworkService.getHomeworkById(id);
        return ResponseEntity.ok(homework);
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Homework>> getHomeworksByTeacher(@PathVariable Long teacherId) {
        List<Homework> homeworks = homeworkService.getHomeworksByTeacher(teacherId);
        return ResponseEntity.ok(homeworks);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Homework>> getHomeworksByCourse(@PathVariable Long courseId) {
        List<Homework> homeworks = homeworkService.getHomeworksByCourse(courseId);
        return ResponseEntity.ok(homeworks);
    }

    @PostMapping
    public ResponseEntity<Homework> createHomework(@RequestBody Map<String, Object> request) {
        String title = request.get("title").toString();
        String description = request.get("description") != null ? request.get("description").toString() : null;
        LocalDateTime dueDate = LocalDateTime.parse(request.get("dueDate").toString());
        Long courseId = Long.valueOf(request.get("courseId").toString());
        Long teacherId = Long.valueOf(request.get("teacherId").toString());

        Homework homework = homeworkService.createHomework(title, description, dueDate, courseId, teacherId);
        return ResponseEntity.ok(homework);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Homework> updateHomework(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request) {
        String title = request.get("title") != null ? request.get("title").toString() : null;
        String description = request.get("description") != null ? request.get("description").toString() : null;
        LocalDateTime dueDate = request.get("dueDate") != null ? LocalDateTime.parse(request.get("dueDate").toString())
                : null;

        Homework homework = homeworkService.updateHomework(id, title, description, dueDate);
        return ResponseEntity.ok(homework);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHomework(@PathVariable Long id) {
        homeworkService.deleteHomework(id);
        return ResponseEntity.ok().build();
    }

    // Submission endpoints
    @GetMapping("/{homeworkId}/submissions")
    public ResponseEntity<List<Submission>> getSubmissionsByHomework(@PathVariable Long homeworkId) {
        List<Submission> submissions = homeworkService.getSubmissionsByHomework(homeworkId);
        return ResponseEntity.ok(submissions);
    }

    @PostMapping("/submissions")
    public ResponseEntity<Submission> submitHomework(@RequestBody Map<String, Object> request) {
        Long homeworkId = Long.valueOf(request.get("homeworkId").toString());
        Long studentId = Long.valueOf(request.get("studentId").toString());
        String urlFichier = request.get("urlFichier") != null ? request.get("urlFichier").toString() : null;

        Submission submission = homeworkService.submitHomework(homeworkId, studentId, urlFichier);
        return ResponseEntity.ok(submission);
    }

    @PutMapping("/submissions/{submissionId}/grade")
    public ResponseEntity<Submission> gradeSubmission(
            @PathVariable Long submissionId,
            @RequestBody Map<String, Object> request) {
        Double note = request.get("note") != null ? Double.valueOf(request.get("note").toString()) : null;
        String commentaire = request.get("commentaire") != null ? request.get("commentaire").toString() : null;

        Submission submission = homeworkService.gradeSubmission(submissionId, note, commentaire);
        return ResponseEntity.ok(submission);
    }

    @GetMapping("/submissions/student/{studentId}")
    public ResponseEntity<List<Submission>> getSubmissionsByStudent(@PathVariable Long studentId) {
        List<Submission> submissions = homeworkService.getSubmissionsByStudent(studentId);
        return ResponseEntity.ok(submissions);
    }
}
