package com.lab4.gelynas.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table (name = "galerija")
public class Galerija {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String pavadinimas;

    @Column(length = 1000)
    private String aprasymas;

    @Column(nullable = false)
    private String nuotraukosUrl;

    @Column(nullable = false)
    private LocalDateTime sukurtaData = LocalDateTime.now();

    @Column(nullable = false)
    private boolean aktyvus = true;
}
