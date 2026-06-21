package com.pharmacy.controller;

import com.pharmacy.dto.SaleResponse;
import com.pharmacy.service.SaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sales")
@RequiredArgsConstructor
public class SaleController {
    private final SaleService saleService;

    @GetMapping
    public List<SaleResponse> findAll() {
        return saleService.findAll();
    }

    @GetMapping("/today")
    public List<SaleResponse> today() {
        return saleService.today();
    }

    @GetMapping("/monthly")
    public List<SaleResponse> monthly() {
        return saleService.monthly();
    }
}
