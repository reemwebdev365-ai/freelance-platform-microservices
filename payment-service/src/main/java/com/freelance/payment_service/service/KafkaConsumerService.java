package com.freelance.payment_service.service;

import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    public void consumePaymentNotification(String message) {
        System.out.println("🔔 Notification received: " + message);
    }
}