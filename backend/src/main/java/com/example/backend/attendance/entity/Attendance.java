package com.example.backend.attendance.entity;

import com.example.backend.academic.entity.Student;
import com.example.backend.course.entity.Course;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Attendance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "date_seance", nullable = false)
    private LocalDate dateSeance;

    @Enumerated(EnumType.STRING)
    private Status status = Status.PRESENT;

    @Column(name = "justification_url", length = 512)
    private String justificationUrl;

    public enum Status {
        PRESENT, ABSENT, RETARD, JUSTIFIE
    }
}
