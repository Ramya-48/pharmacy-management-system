package com.pharmacy.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class InvoiceRequest {
    @NotBlank
    private String customerName;

    @NotBlank
    @Pattern(regexp = "^[0-9+\\- ]{7,20}$")
    private String customerPhone;

    @NotEmpty
    @Valid
    private List<Item> items;

    @Getter
    @Setter
    public static class Item {
        @NotNull
        private Long medicineId;

        @NotNull
        @Positive
        private Integer quantity;
    }
}
