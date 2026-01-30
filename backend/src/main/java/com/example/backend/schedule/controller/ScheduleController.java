package com.example.backend.schedule.controller;

import com.example.backend.schedule.entity.Schedule;
import com.example.backend.schedule.service.ScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ScheduleController {

    private final ScheduleService scheduleService;

    @PostMapping
    public ResponseEntity<Schedule> createSchedule(@RequestBody Map<String, Object> request) {
        Long courseId = Long.valueOf(request.get("courseId").toString());
        Schedule.JourSemaine jourSemaine = Schedule.JourSemaine.valueOf(request.get("jourSemaine").toString());
        LocalTime heureDebut = LocalTime.parse(request.get("heureDebut").toString());
        LocalTime heureFin = LocalTime.parse(request.get("heureFin").toString());
        String salle = request.get("salle").toString();

        Schedule schedule = scheduleService.createSchedule(courseId, jourSemaine, heureDebut, heureFin, salle);
        return ResponseEntity.ok(schedule);
    }

    @GetMapping
    public ResponseEntity<List<Schedule>> getAllSchedules() {
        List<Schedule> schedules = scheduleService.getAllSchedules();
        return ResponseEntity.ok(schedules);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Schedule>> getSchedulesByCourse(@PathVariable Long courseId) {
        List<Schedule> schedules = scheduleService.getSchedulesByCourse(courseId);
        return ResponseEntity.ok(schedules);
    }

    @GetMapping("/day/{day}")
    public ResponseEntity<List<Schedule>> getSchedulesByDay(@PathVariable String day) {
        Schedule.JourSemaine jourSemaine = Schedule.JourSemaine.valueOf(day);
        List<Schedule> schedules = scheduleService.getSchedulesByDay(jourSemaine);
        return ResponseEntity.ok(schedules);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Schedule> updateSchedule(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request) {
        Schedule.JourSemaine jourSemaine = request.get("jourSemaine") != null
                ? Schedule.JourSemaine.valueOf(request.get("jourSemaine").toString())
                : null;
        LocalTime heureDebut = request.get("heureDebut") != null ? LocalTime.parse(request.get("heureDebut").toString())
                : null;
        LocalTime heureFin = request.get("heureFin") != null ? LocalTime.parse(request.get("heureFin").toString())
                : null;
        String salle = request.get("salle") != null ? request.get("salle").toString() : null;

        Schedule schedule = scheduleService.updateSchedule(id, jourSemaine, heureDebut, heureFin, salle);
        return ResponseEntity.ok(schedule);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSchedule(@PathVariable Long id) {
        scheduleService.deleteSchedule(id);
        return ResponseEntity.ok().build();
    }
}
