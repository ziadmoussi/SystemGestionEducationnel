package com.example.backend.schedule.repository;

import com.example.backend.schedule.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByCourseId(Long courseId);

    List<Schedule> findByJourSemaine(Schedule.JourSemaine jourSemaine);
}
