package com.lab4.gelynas.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "kategorijos")

public class Kategorija {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Kategorijos pavadinimas negali būti tuščias")
    @Size(min = 2, max = 50, message = "Kategorijos pavadinimas turi būti nuo 2 iki 50 simbolių")
    @Column(unique = true, nullable = false)
    private String pavadinimas;
}
