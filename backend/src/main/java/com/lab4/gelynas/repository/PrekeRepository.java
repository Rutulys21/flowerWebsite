package com.lab4.gelynas.repository;

import com.lab4.gelynas.entity.Preke;
import com.lab4.gelynas.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
//import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

//@Repository
public interface  PrekeRepository extends JpaRepository<Preke, Long> {
    /*
     * @Query("SELCT p from Preke p WHERE LOWER(p.pavadinimas) LIKE LOWER(CONCAT("%", :paieska, "%"))")
     * List<Preke> findByPavadinimasContainingIgnoreCase(@Param("paieska") String paieska);
     * */
    List<Preke> findByPavadinimasContainingIgnoreCaseOrderBySukurtaDataAsc(String paieska);

    /*
     * @Query("SELECT p from Preke p JOIN p.kategorija k WHERE k.pavadinimas = :kategorija")
     * List<Preke> findByKategorija(@Param("kategorija") String kategorija);
     * */
    List<Preke> findByKategorijaPavadinimasOrderBySukurtaDataAsc(String kategorija);


    @Query("SELECT MAX(p.atnaujinta) FROM Preke p")
    LocalDateTime findLastUpdated();
}
