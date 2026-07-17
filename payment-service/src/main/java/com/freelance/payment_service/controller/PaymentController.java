package com.freelance.payment_service.controller;

import com.freelance.payment_service.model.Payment;
import com.freelance.payment_service.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public ResponseEntity<Payment> createPayment(@RequestBody Payment payment) {
        return ResponseEntity.ok(paymentService.createPayment(payment));
    }

    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(@PathVariable Long id) {
        return ResponseEntity.ok(paymentService.getPaymentById(id));
    }

    @GetMapping("/client/{email}")
    public ResponseEntity<List<Payment>> getPaymentsByClient(@PathVariable String email) {
        return ResponseEntity.ok(paymentService.getPaymentsByClient(email));
    }

    @GetMapping("/freelancer/{email}")
    public ResponseEntity<List<Payment>> getPaymentsByFreelancer(@PathVariable String email) {
        return ResponseEntity.ok(paymentService.getPaymentsByFreelancer(email));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Payment> updateStatus(@PathVariable Long id, @RequestParam Payment.Status status) {
        return ResponseEntity.ok(paymentService.updateStatus(id, status));
    }
}