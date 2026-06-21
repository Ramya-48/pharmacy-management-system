package com.pharmacy.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@Builder
public class MedicineResponse {
    private Long id;
    private String medicineName;
    private Long categoryId;
    private String categoryName;
    private Long supplierId;
    private String supplierName;
    private String manufacturer;
    private String batchNumber;
    private BigDecimal price;
    private Integer quantity;
    private LocalDate expiryDate;
    private String description;
}
