package com.example.backend.schedule.service;

import com.example.backend.course.entity.Course;
import com.example.backend.course.repository.CourseRepository;
import com.example.backend.schedule.entity.Schedule;
import com.example.backend.schedule.repository.ScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final CourseRepository courseRepository;

    @Transactional
    public Schedule createSchedule(Long courseId, Schedule.JourSemaine jourSemaine, LocalTime heureDebut,
            LocalTime heureFin,
            String salle) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Schedule schedule = new Schedule();
        schedule.setCourse(course);
        schedule.setJourSemaine(jourSemaine);
        schedule.setHeureDebut(heureDebut);
        schedule.setHeureFin(heureFin);
        schedule.setSalle(salle);

        return scheduleRepository.save(schedule);
    }

    public List<Schedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }

    public List<Schedule> getSchedulesByCourse(Long courseId) {
        return scheduleRepository.findByCourseId(courseId);
    }

    public List<Schedule> getSchedulesByDay(Schedule.JourSemaine day) {
        return scheduleRepository.findByJourSemaine(day);
    }

    @Transactional
    public Schedule updateSchedule(Long id, Schedule.JourSemaine jourSemaine, LocalTime heureDebut, LocalTime heureFin,
            String salle) {
        Schedule schedule = scheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        if (jourSemaine != null)
            schedule.setJourSemaine(jourSemaine);
        if (heureDebut != null)
            schedule.setHeureDebut(heureDebut);
        if (heureFin != null)
            schedule.setHeureFin(heureFin);
        if (salle != null)
            schedule.setSalle(salle);

        return scheduleRepository.save(schedule);
    }

    @Transactional
    public void deleteSchedule(Long id) {
        scheduleRepository.deleteById(id);
    }
}
