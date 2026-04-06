package com.finance.controller;

import com.finance.model.Client;
import com.finance.repository.ClientRepository;
import com.finance.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "*")
public class ClientController {

    private final ClientRepository clientRepo;
    private final EmailService emailService;

    public ClientController(ClientRepository clientRepo, EmailService emailService) {
        this.clientRepo = clientRepo;
        this.emailService = emailService;
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> submitContact(@Valid @RequestBody Client client) {
        // 1. Save to database
        clientRepo.save(client);

        // 2. Send notification email to company (async-safe — errors are caught internally)
        emailService.sendApplicationNotification(client);

        return ResponseEntity.ok(Map.of(
            "status", "success",
            "message", "Thank you " + client.getName() + "! Our team will contact you within 24 hours."
        ));
    }
}
