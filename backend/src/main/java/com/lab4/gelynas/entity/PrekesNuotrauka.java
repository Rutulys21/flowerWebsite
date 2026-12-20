package com.lab4.gelynas.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
// Visas šitas dėl rekursijos avoidance ryšiui PrekesNuotrauka ir Preke, nes (`Preke.papildomosNuotraukos` ↔ `PrekesNuotrauka.preke`)
@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@ToString(exclude = "preke")
@Table(name = "prekes_nuotrauka")
public class PrekesNuotrauka {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String url;

    private Integer eiliskumas;

    @ManyToOne
    @JoinColumn(name = "preke_id", nullable = false)
    @JsonIgnore
    private Preke preke;
}
