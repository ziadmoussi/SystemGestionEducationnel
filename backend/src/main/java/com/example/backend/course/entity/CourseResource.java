package com.example.backend.course.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "course_resources")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourseResource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(nullable = false)
    private String titre;

    @Column(name = "type_fichier")
    private String typeFichier;

    @Column(name = "url_fichier", length = 512)
    private String urlFichier;

    @Column(name = "date_publication")
    private LocalDateTime datePublication;

    @PrePersist
    protected void onCreate() {
        datePublication = LocalDateTime.now();
    }
}
