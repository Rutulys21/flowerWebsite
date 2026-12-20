package com.lab4.gelynas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GalerijaResponse {

    @NotBlank(message = "Pavadinimas negali būti tuščias")
    private String pavadinimas;

    private String aprasymas;

    @NotBlank(message = "Nuotraukos URL negali būti tuščias")
    private String nuotraukosUrl;
}
