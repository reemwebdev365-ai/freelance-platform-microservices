


package com.freelance.payment_service.service;

import com.freelance.payment_service.model.Payment;
import com.freelance.payment_service.repository.PaymentRepository;
import org.springframework.stereotype.Service;
import java.util.List;


/**
 * Singleton Pattern - Managed by Spring IoC Container
 * Only one instance of PaymentService exists throughout the application lifecycle
 */


@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final KafkaProducerService kafkaProducerService;

    public PaymentService(PaymentRepository paymentRepository, KafkaProducerService kafkaProducerService) {
        this.paymentRepository = paymentRepository;
        this.kafkaProducerService = kafkaProducerService;
    }

    public Payment createPayment(Payment payment) {
        Payment saved = paymentRepository.save(payment);
        kafkaProducerService.sendPaymentNotification(
                "New payment created - ID: " + saved.getId() +
                        " | Amount: $" + saved.getAmount() +
                        " | Client: " + saved.getClientEmail()
        );
        return saved;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
    }

    public List<Payment> getPaymentsByClient(String clientEmail) {
        return paymentRepository.findByClientEmail(clientEmail);
    }

    public List<Payment> getPaymentsByFreelancer(String freelancerEmail) {
        return paymentRepository.findByFreelancerEmail(freelancerEmail);
    }

    public Payment updateStatus(Long id, Payment.Status status) {
        Payment payment = getPaymentById(id);
        payment.setStatus(status);
        return paymentRepository.save(payment);
    }
}