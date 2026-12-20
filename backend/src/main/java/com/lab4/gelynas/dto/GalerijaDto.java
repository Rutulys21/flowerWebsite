package com.lab4.gelynas.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GalerijaDto {
    private Long id;
    private String pavadinimas;
    private String aprasymas;
    private String nuotraukosUrl;
    private LocalDateTime sukurtaData;
    private boolean aktyvus;
}
