package com.example.backend.messaging.service;

import com.example.backend.authentification.entity.Utilisateur;
import com.example.backend.authentification.repository.UtilisateurRepository;
import com.example.backend.messaging.entity.Message;
import com.example.backend.messaging.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MessagingService {

    private final MessageRepository messageRepository;
    private final UtilisateurRepository utilisateurRepository;

    @Transactional
    public Message sendMessage(Long senderId, Long receiverId, String content) {
        Utilisateur sender = utilisateurRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        Utilisateur receiver = utilisateurRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        Message message = new Message();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(content);
        message.setLu(false);

        return messageRepository.save(message);
    }

    public List<Message> getUserMessages(Long userId) {
        return messageRepository.findMessagesByUserId(userId);
    }

    public List<Message> getUnreadMessages(Long userId) {
        return messageRepository.findUnreadMessagesByUserId(userId);
    }

    public List<Message> getConversation(Long user1Id, Long user2Id) {
        return messageRepository.findConversationBetweenUsers(user1Id, user2Id);
    }

    @Transactional
    public void markAsRead(Long messageId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        message.setLu(true);
        messageRepository.save(message);
    }

    @Transactional
    public void deleteMessage(Long messageId) {
        messageRepository.deleteById(messageId);
    }
}
