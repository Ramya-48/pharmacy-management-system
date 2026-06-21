package com.pharmacy.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
public class MedicineRequest {
    @NotBlank
    @Size(max = 150)
    private String medicineName;

    @NotNull
    private Long categoryId;

    @NotNull
    private Long supplierId;

    @NotBlank
    @Size(max = 150)
    private String manufacturer;

    @NotBlank
    @Size(max = 80)
    private String batchNumber;

    @NotNull
    @Positive
    private BigDecimal price;

    @NotNull
    @PositiveOrZero
    private Integer quantity;

    @NotNull
    private LocalDate expiryDate;

    @Size(max = 1000)
    private String description;
}
