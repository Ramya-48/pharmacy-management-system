package com.pharmacy.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
public class InvoiceResponse {
    private Long id;
    private String invoiceNumber;
    private String customerName;
    private String customerPhone;
    private BigDecimal totalAmount;
    private LocalDateTime invoiceDate;
    private List<Item> items;

    @Getter
    @Setter
    @Builder
    public static class Item {
        private Long id;
        private Long medicineId;
        private String medicineName;
        private Integer quantity;
        private BigDecimal price;
        private BigDecimal total;
    }
}
