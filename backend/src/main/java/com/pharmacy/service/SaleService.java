package com.pharmacy.service;

import com.pharmacy.dto.SaleResponse;

import java.math.BigDecimal;
import java.util.List;

public interface SaleService {
    List<SaleResponse> findAll();
    List<SaleResponse> today();
    List<SaleResponse> monthly();
    BigDecimal todayTotal();
    BigDecimal monthlyTotal();
}
