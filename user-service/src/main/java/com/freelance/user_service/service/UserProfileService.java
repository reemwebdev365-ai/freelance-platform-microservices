package com.freelance.user_service.service;

import com.freelance.user_service.model.UserProfile;
import com.freelance.user_service.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

/**
 * Singleton Pattern - Managed by Spring IoC Container
 * Only one instance of UserProfileService exists throughout the application lifecycle
 */


@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserProfileRepository userProfileRepository;

    public UserProfile createProfile(UserProfile profile) {
        return userProfileRepository.save(profile);
    }

    public UserProfile getProfileByEmail(String email) {
        return userProfileRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
    }

    public UserProfile getProfileById(Long id) {
        return userProfileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
    }

    public List<UserProfile> getAllProfiles() {
        return userProfileRepository.findAll();
    }

    public UserProfile updateProfile(Long id, UserProfile updatedProfile) {
        UserProfile profile = getProfileById(id);
        profile.setFullName(updatedProfile.getFullName());
        profile.setBio(updatedProfile.getBio());
        profile.setSkills(updatedProfile.getSkills());
        return userProfileRepository.save(profile);
    }

    public void deleteProfile(Long id) {
        userProfileRepository.deleteById(id);
    }
}