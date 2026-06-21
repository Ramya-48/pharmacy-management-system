package com.pharmacy.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class SupplierResponse {
    private Long id;
    private String supplierName;
    private String phone;
    private String email;
    private String address;
}
