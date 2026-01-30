package com.example.backend.admin.service;

import com.example.backend.academic.entity.Classe;
import com.example.backend.academic.entity.Student;
import com.example.backend.academic.repository.StudentRepository;
import com.example.backend.authentification.entity.Utilisateur;
import com.example.backend.authentification.repository.UtilisateurRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminReportService {

    private final UtilisateurRepository utilisateurRepository;
    private final StudentRepository studentRepository;

    public byte[] generateUsersReport() {
        List<Utilisateur> users = utilisateurRepository.findAll();
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4.rotate());
        PdfWriter.getInstance(document, out);

        document.open();

        Font fontTitre = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20, Color.BLACK);
        Paragraph titre = new Paragraph("RAPPORT GLOBAL DES UTILISATEURS", fontTitre);
        titre.setAlignment(Paragraph.ALIGN_CENTER);
        titre.setSpacingAfter(20);
        document.add(titre);

        Paragraph info = new Paragraph(
                "Date du rapport : " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")));
        info.setSpacingAfter(10);
        document.add(info);

        PdfPTable table = new PdfPTable(5);
        table.setWidthPercentage(100);
        table.setWidths(new float[] { 1, 3, 4, 2, 2 });

        addTableHeader(table, new String[] { "ID", "Nom Utilisateur", "Email", "Rôle", "Statut" });

        for (Utilisateur user : users) {
            table.addCell(user.getId().toString());
            table.addCell(user.getNomUtilisateur());
            table.addCell(user.getEmail());
            table.addCell(user.getRole().toString());
            table.addCell(user.getEstActif() ? "Actif" : "Inactif");
        }

        document.add(table);
        document.close();
        return out.toByteArray();
    }

    public byte[] generateClassReport(Classe classe) {
        List<Student> students = studentRepository.findAll().stream()
                .filter(s -> s.getClasse() != null && s.getClasse().getId().equals(classe.getId()))
                .toList();

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);

        document.open();

        Font fontTitre = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, new Color(43, 84, 126));
        Paragraph titre = new Paragraph("LISTE DES ÉTUDIANTS - CLASSE: " + classe.getNom(), fontTitre);
        titre.setAlignment(Paragraph.ALIGN_CENTER);
        titre.setSpacingAfter(20);
        document.add(titre);

        Paragraph info = new Paragraph("Niveau: " + classe.getNiveau() + " | Année: " + classe.getAnneeAcademique());
        info.setSpacingAfter(15);
        document.add(info);

        PdfPTable table = new PdfPTable(3);
        table.setWidthPercentage(100);
        table.setWidths(new float[] { 2, 4, 4 });

        addTableHeader(table, new String[] { "Matricule", "Nom Complet", "Email" });

        for (Student s : students) {
            table.addCell(s.getMatricule());
            table.addCell(s.getUtilisateur().getNomUtilisateur());
            table.addCell(s.getUtilisateur().getEmail());
        }

        document.add(table);

        Paragraph total = new Paragraph("\nTotal Étudiants : " + students.size());
        total.setAlignment(Paragraph.ALIGN_RIGHT);
        document.add(total);

        document.close();
        return out.toByteArray();
    }

    private void addTableHeader(PdfPTable table, String[] headers) {
        PdfPCell cell = new PdfPCell();
        cell.setBackgroundColor(new Color(67, 56, 202));
        cell.setPadding(8);
        Font font = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, Color.WHITE);

        for (String header : headers) {
            cell.setPhrase(new Phrase(header, font));
            table.addCell(cell);
        }
    }
}
