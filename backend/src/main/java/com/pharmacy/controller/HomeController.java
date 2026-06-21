package com.pharmacy.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HomeController {
    @GetMapping({"/", "/api/health"})
    public Map<String, String> health() {
        return Map.of(
                "application", "Smart Pharmacy & Medicine Management System",
                "status", "running",
                "frontend", "http://127.0.0.1:5173",
                "api", "http://127.0.0.1:8080/api"
        );
    }
}
