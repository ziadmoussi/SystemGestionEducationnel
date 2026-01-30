package com.example.backend.messaging.entity;

import com.example.backend.authentification.entity.Utilisateur;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "sender_id", nullable = false)
    private Utilisateur sender;

    @ManyToOne
    @JoinColumn(name = "receiver_id", nullable = false)
    private Utilisateur receiver;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "date_envoi")
    private LocalDateTime dateEnvoi;

    private Boolean lu = false;

    @PrePersist
    protected void onCreate() {
        dateEnvoi = LocalDateTime.now();
    }
}
