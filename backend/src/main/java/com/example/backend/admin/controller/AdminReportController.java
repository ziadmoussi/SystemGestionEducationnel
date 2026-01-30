package com.example.backend.admin.controller;

import com.example.backend.academic.entity.Classe;
import com.example.backend.academic.repository.ClasseRepository;
import com.example.backend.admin.service.AdminReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/reports")
@RequiredArgsConstructor
public class AdminReportController {

    private final AdminReportService reportService;
    private final ClasseRepository classeRepository;

    @GetMapping("/users")
    public ResponseEntity<byte[]> downloadUsersReport() {
        byte[] pdf = reportService.generateUsersReport();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=rapport_utilisateurs.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @GetMapping("/class/{classId}")
    public ResponseEntity<byte[]> downloadClassReport(@PathVariable Long classId) {
        Classe classe = classeRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Classe non trouvée"));

        byte[] pdf = reportService.generateClassReport(classe);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=liste_classe_" + classe.getNom() + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
