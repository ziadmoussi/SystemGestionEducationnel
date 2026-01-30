package com.example.backend.academic.service;

import com.example.backend.academic.entity.Student;
import com.example.backend.course.entity.Course;
import com.example.backend.homework.entity.Submission;
import com.example.backend.homework.repository.SubmissionRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BulletinPdfService {

    private final SubmissionRepository submissionRepository;

    public byte[] genererBulletinPdf(Student student, List<Course> courses) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);

        document.open();

        // Titre
        Font fontTitre = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22, Color.DARK_GRAY);
        Paragraph titre = new Paragraph("BULLETIN DE NOTES ACADÉMIQUE", fontTitre);
        titre.setAlignment(Paragraph.ALIGN_CENTER);
        titre.setSpacingAfter(20);
        document.add(titre);

        // Infos Étudiant
        Font fontInfo = FontFactory.getFont(FontFactory.HELVETICA, 12);
        document.add(new Paragraph("Nom: " + student.getUtilisateur().getNomUtilisateur(), fontInfo));
        document.add(new Paragraph("Email: " + student.getUtilisateur().getEmail(), fontInfo));
        document.add(new Paragraph("Matricule: " + student.getMatricule(), fontInfo));
        document.add(new Paragraph("Classe: " + (student.getClasse() != null ? student.getClasse().getNom() : "N/A"),
                fontInfo));
        document.add(new Paragraph("Année: 2025-2026", fontInfo));
        document.add(new Paragraph(" ", fontInfo)); // Spacer

        // Tableau des notes
        PdfPTable table = new PdfPTable(3);
        table.setWidthPercentage(100);
        table.setSpacingBefore(10);

        // Headers
        writeTableHeader(table);

        double sommePoints = 0;
        int nbModules = 0;

        for (Course course : courses) {
            table.addCell(course.getNom());

            List<Submission> submissions = submissionRepository.findByStudentId(student.getId());
            // Simplification: on prend la première note trouvée pour ce cours via ses
            // devoirs
            Double note = submissions.stream()
                    .filter(s -> s.getHomework().getCourse().getId().equals(course.getId()))
                    .filter(s -> s.getNote() != null)
                    .map(Submission::getNote)
                    .findFirst()
                    .orElse(null);

            if (note != null) {
                table.addCell(String.format("%.2f / 20", note));
                table.addCell(note >= 10 ? "VALIDÉ" : "NON VALIDÉ");
                sommePoints += note;
                nbModules++;
            } else {
                table.addCell("Non noté");
                table.addCell("-");
            }
        }

        document.add(table);

        // Moyenne Générale
        if (nbModules > 0) {
            double moyenne = sommePoints / nbModules;
            Font fontMoyenne = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14, Color.BLUE);
            Paragraph pMoyenne = new Paragraph("\nMOYENNE GÉNÉRALE : " + String.format("%.2f", moyenne) + " / 20",
                    fontMoyenne);
            pMoyenne.setAlignment(Paragraph.ALIGN_RIGHT);
            document.add(pMoyenne);

            Paragraph mention = new Paragraph("Résultat: " + (moyenne >= 10 ? "ADMIS" : "AJOURNÉ"), fontMoyenne);
            mention.setAlignment(Paragraph.ALIGN_RIGHT);
            document.add(mention);
        }

        document.close();
        return out.toByteArray();
    }

    private void writeTableHeader(PdfPTable table) {
        PdfPCell cell = new PdfPCell();
        cell.setBackgroundColor(Color.LIGHT_GRAY);
        cell.setPadding(5);

        Font font = FontFactory.getFont(FontFactory.HELVETICA_BOLD);

        cell.setPhrase(new Phrase("Module / Matière", font));
        table.addCell(cell);

        cell.setPhrase(new Phrase("Note", font));
        table.addCell(cell);

        cell.setPhrase(new Phrase("Résultat", font));
        table.addCell(cell);
    }
}
