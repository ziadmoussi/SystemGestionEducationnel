package com.example.backend.attendance.repository;

import com.example.backend.attendance.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);

    List<Attendance> findByCourseId(Long courseId);

    List<Attendance> findByStudentIdAndCourseId(Long studentId, Long courseId);

    List<Attendance> findByStudentIdAndStatus(Long studentId, Attendance.Status status);

    Long countByStudentIdAndStatus(Long studentId, Attendance.Status status);
}
