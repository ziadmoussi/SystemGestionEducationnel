package com.example.backend.messaging.repository;

import com.example.backend.messaging.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("SELECT m FROM Message m WHERE m.sender.id = :userId OR m.receiver.id = :userId ORDER BY m.dateEnvoi DESC")
    List<Message> findMessagesByUserId(Long userId);

    @Query("SELECT m FROM Message m WHERE m.receiver.id = :userId AND m.lu = false")
    List<Message> findUnreadMessagesByUserId(Long userId);

    @Query("SELECT m FROM Message m WHERE (m.sender.id = :user1Id AND m.receiver.id = :user2Id) OR (m.sender.id = :user2Id AND m.receiver.id = :user1Id) ORDER BY m.dateEnvoi ASC")
    List<Message> findConversationBetweenUsers(Long user1Id, Long user2Id);
}
