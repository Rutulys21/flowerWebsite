package com.lab4.gelynas.repository;

import com.lab4.gelynas.entity.Galerija;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GalerijaRepository extends JpaRepository<Galerija, Long> {
    List<Galerija> findAllByAktyvusTrueOrderBySukurtaDataAsc();
    //List<Galerija> findAllByOrderBySukurtaDataAsc();

    //List<Galerija> findByPavadinimasContainsIgnoreCase(String pavadinimas);
}
