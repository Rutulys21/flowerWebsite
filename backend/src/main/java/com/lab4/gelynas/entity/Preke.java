package com.lab4.gelynas.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@ToString(exclude = "papildomosNuotraukos")
@NoArgsConstructor
@AllArgsConstructor
@Table(name="prekes")
public class Preke {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Pavadinimas negali būti tuščias")
    @Size(min = 2, max = 100, message = "Pavadinimas turi būti nuo 2 iki 100 simbolių")
    @Column(nullable = false)
    private String pavadinimas;

    @Size(max = 1000, message = "Aprašymas negali viršyti 1000 simbolių")
    private String aprasymas;

    @NotNull(message = "Kaina negali būti tuščia")
    private Double kaina;

    @NotNull(message = "Kiekis negali būti tuščias")
    @Min(value = 0, message = "Kiekis negali būti neigiamas")
    @Max(value = 100000, message = "Kiekis negali viršyti 100000")
    private Integer kiekis;

    private boolean pasiekiama;

    @Column(columnDefinition = "TEXT")
    private String nuotrauka;

    @ManyToOne
    @JoinColumn(name="kategorija_id")
    private Kategorija kategorija;

    private LocalDateTime atnaujinta;
    private LocalDateTime sukurtaData;

    @OneToMany(mappedBy = "preke", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("eiliskumas ASC")
    private List<PrekesNuotrauka> papildomosNuotraukos = new ArrayList<>();

    @PrePersist
    public void onCreate() {
        atnaujinta = LocalDateTime.now();
        sukurtaData = LocalDateTime.now();
    }

    @PreUpdate
    public void onUpdate() {
        atnaujinta = LocalDateTime.now();
    }
}
