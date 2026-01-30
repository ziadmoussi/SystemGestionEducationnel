package com.example.backend.homework.service;

import com.example.backend.academic.entity.Student;
import com.example.backend.academic.entity.Teacher;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.academic.repository.TeacherRepository;
import com.example.backend.course.entity.Course;
import com.example.backend.course.repository.CourseRepository;
import com.example.backend.homework.entity.Homework;
import com.example.backend.homework.entity.Submission;
import com.example.backend.homework.repository.HomeworkRepository;
import com.example.backend.homework.repository.SubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HomeworkManagementService {

    private final HomeworkRepository homeworkRepository;
    private final SubmissionRepository submissionRepository;
    private final CourseRepository courseRepository;
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;

    // Homework CRUD operations
    public List<Homework> getAllHomeworks() {
        return homeworkRepository.findAll();
    }

    public Homework getHomeworkById(Long id) {
        return homeworkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Homework not found"));
    }

    @Transactional
    public Homework createHomework(String title, String description, LocalDateTime dueDate, Long courseId,
            Long teacherId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        Homework homework = new Homework();
        homework.setTitle(title);
        homework.setDescription(description);
        homework.setDueDate(dueDate);
        homework.setCourse(course);
        homework.setTeacher(teacher);

        return homeworkRepository.save(homework);
    }

    @Transactional
    public Homework updateHomework(Long id, String title, String description, LocalDateTime dueDate) {
        Homework homework = getHomeworkById(id);

        if (title != null)
            homework.setTitle(title);
        if (description != null)
            homework.setDescription(description);
        if (dueDate != null)
            homework.setDueDate(dueDate);

        return homeworkRepository.save(homework);
    }

    @Transactional
    public void deleteHomework(Long id) {
        homeworkRepository.deleteById(id);
    }

    public List<Homework> getHomeworksByCourse(Long courseId) {
        return homeworkRepository.findByCourseId(courseId);
    }

    public List<Homework> getHomeworksByTeacher(Long teacherId) {
        return homeworkRepository.findByTeacherId(teacherId);
    }

    // Submission operations
    @Transactional
    public Submission submitHomework(Long homeworkId, Long studentId, String urlFichier) {
        Homework homework = getHomeworkById(homeworkId);
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Submission submission = new Submission();
        submission.setHomework(homework);
        submission.setStudent(student);
        submission.setUrlFichier(urlFichier);

        return submissionRepository.save(submission);
    }

    public List<Submission> getSubmissionsByHomework(Long homeworkId) {
        return submissionRepository.findByHomeworkId(homeworkId);
    }

    public List<Submission> getSubmissionsByStudent(Long studentId) {
        return submissionRepository.findByStudentId(studentId);
    }

    @Transactional
    public Submission gradeSubmission(Long submissionId, Double note, String commentaire) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission non trouvée"));

        if (note != null)
            submission.setNote(note);
        if (commentaire != null)
            submission.setCommentaire(commentaire);

        return submissionRepository.save(submission);
    }
}
