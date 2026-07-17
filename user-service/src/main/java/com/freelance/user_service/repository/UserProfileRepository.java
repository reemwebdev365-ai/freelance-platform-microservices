package com.freelance.user_service.repository;

import com.freelance.user_service.model.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

/**
 * Repository Pattern implementation for UserProfile entity
 * Abstracts database operations from business logic
 */

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByEmail(String email);
}