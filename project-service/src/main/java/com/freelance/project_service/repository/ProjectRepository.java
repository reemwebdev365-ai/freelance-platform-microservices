package com.freelance.project_service.repository;

import com.freelance.project_service.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByClientEmail(String clientEmail);
    List<Project> findByStatus(Project.Status status);
}