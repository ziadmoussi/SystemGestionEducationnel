package com.example.backend.homework.repository;

import com.example.backend.homework.entity.Homework;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HomeworkRepository extends JpaRepository<Homework, Long> {
    List<Homework> findByCourseId(Long courseId);

    List<Homework> findByTeacherId(Long teacherId);

    List<Homework> findByCourseIdIn(List<Long> courseIds);
}
