package com.pharmacy.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
public class DashboardResponse {
    private long totalMedicines;
    private long totalCategories;
    private long totalSuppliers;
    private BigDecimal todaySales;
    private BigDecimal monthlySales;
    private long lowStockMedicines;
    private long expiredMedicines;
}
