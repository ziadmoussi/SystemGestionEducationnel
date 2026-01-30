package com.example.backend.homework.repository;

import com.example.backend.homework.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByHomeworkId(Long homeworkId);

    List<Submission> findByStudentId(Long studentId);

    Optional<Submission> findByHomeworkIdAndStudentId(Long homeworkId, Long studentId);
}
