package com.example.backend.attendance.controller;

import com.example.backend.attendance.entity.Attendance;
import com.example.backend.attendance.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    public ResponseEntity<Attendance> markAttendance(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        Long courseId = Long.valueOf(request.get("courseId").toString());
        LocalDate dateSeance = LocalDate.parse(request.get("dateSeance").toString());
        Attendance.Status status = Attendance.Status.valueOf(request.get("status").toString());
        String justificationUrl = request.get("justificationUrl") != null ? request.get("justificationUrl").toString()
                : null;

        Attendance attendance = attendanceService.markAttendance(studentId, courseId, dateSeance, status,
                justificationUrl);
        return ResponseEntity.ok(attendance);
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Attendance>> getAttendanceByStudent(@PathVariable Long studentId) {
        List<Attendance> attendances = attendanceService.getAttendanceByStudent(studentId);
        return ResponseEntity.ok(attendances);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Attendance>> getAttendanceByCourse(@PathVariable Long courseId) {
        List<Attendance> attendances = attendanceService.getAttendanceByCourse(courseId);
        return ResponseEntity.ok(attendances);
    }

    @GetMapping("/student/{studentId}/course/{courseId}")
    public ResponseEntity<List<Attendance>> getAttendanceByStudentAndCourse(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {
        List<Attendance> attendances = attendanceService.getAttendanceByStudentAndCourse(studentId, courseId);
        return ResponseEntity.ok(attendances);
    }

    @GetMapping("/student/{studentId}/absences")
    public ResponseEntity<List<Attendance>> getAbsencesByStudent(@PathVariable Long studentId) {
        List<Attendance> absences = attendanceService.getAbsencesByStudent(studentId);
        return ResponseEntity.ok(absences);
    }

    @GetMapping("/student/{studentId}/absences/count")
    public ResponseEntity<Long> countUnjustifiedAbsences(@PathVariable Long studentId) {
        Long count = attendanceService.countUnjustifiedAbsences(studentId);
        return ResponseEntity.ok(count);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Attendance> updateAttendance(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request) {
        Attendance.Status status = request.get("status") != null
                ? Attendance.Status.valueOf(request.get("status").toString())
                : null;
        String justificationUrl = request.get("justificationUrl") != null ? request.get("justificationUrl").toString()
                : null;

        Attendance attendance = attendanceService.updateAttendance(id, status, justificationUrl);
        return ResponseEntity.ok(attendance);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return ResponseEntity.ok().build();
    }
}
