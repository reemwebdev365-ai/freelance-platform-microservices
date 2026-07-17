package com.freelance.auth_service.dto;

import com.freelance.auth_service.model.User;

public class RegisterRequest {
    private String fullName;
    private String email;
    private String password;
    private User.Role role;

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public User.Role getRole() { return role; }
    public void setRole(User.Role role) { this.role = role; }
}