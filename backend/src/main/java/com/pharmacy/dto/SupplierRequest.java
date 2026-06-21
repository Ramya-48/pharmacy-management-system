package com.pharmacy.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SupplierRequest {
    @NotBlank
    @Size(max = 120)
    private String supplierName;

    @NotBlank
    @Pattern(regexp = "^[0-9+\\- ]{7,20}$")
    private String phone;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    @Size(max = 1000)
    private String address;
}
