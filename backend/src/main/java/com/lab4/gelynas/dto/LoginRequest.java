package com.lab4.gelynas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "Vartotojo vardas negali būti tuščias")
    private String username;

    @NotBlank(message = "Slaptažodis negali būti tuščias")
    private String password;
}
