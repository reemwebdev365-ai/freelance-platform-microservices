package com.freelance.payment_service.repository;

import com.freelance.payment_service.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByClientEmail(String clientEmail);
    List<Payment> findByFreelancerEmail(String freelancerEmail);
    List<Payment> findByProjectId(Long projectId);
}