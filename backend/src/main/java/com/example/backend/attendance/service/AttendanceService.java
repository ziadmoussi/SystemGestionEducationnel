package com.example.backend.attendance.service;

import com.example.backend.academic.entity.Student;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.attendance.entity.Attendance;
import com.example.backend.attendance.repository.AttendanceRepository;
import com.example.backend.course.entity.Course;
import com.example.backend.course.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    @Transactional
    public Attendance markAttendance(Long studentId, Long courseId, LocalDate dateSeance,
            Attendance.Status status, String justificationUrl) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Attendance attendance = new Attendance();
        attendance.setStudent(student);
        attendance.setCourse(course);
        attendance.setDateSeance(dateSeance);
        attendance.setStatus(status);
        attendance.setJustificationUrl(justificationUrl);

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public List<Attendance> getAttendanceByCourse(Long courseId) {
        return attendanceRepository.findByCourseId(courseId);
    }

    public List<Attendance> getAttendanceByStudentAndCourse(Long studentId, Long courseId) {
        return attendanceRepository.findByStudentIdAndCourseId(studentId, courseId);
    }

    public List<Attendance> getAbsencesByStudent(Long studentId) {
        return attendanceRepository.findByStudentIdAndStatus(studentId, Attendance.Status.ABSENT);
    }

    public Long countUnjustifiedAbsences(Long studentId) {
        return attendanceRepository.countByStudentIdAndStatus(studentId, Attendance.Status.ABSENT);
    }

    @Transactional
    public Attendance updateAttendance(Long id, Attendance.Status status, String justificationUrl) {
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance record not found"));

        if (status != null)
            attendance.setStatus(status);
        if (justificationUrl != null)
            attendance.setJustificationUrl(justificationUrl);

        return attendanceRepository.save(attendance);
    }

    @Transactional
    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}
