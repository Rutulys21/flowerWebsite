package com.lab4.gelynas.repository;

import com.lab4.gelynas.entity.Kategorija;
import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;

import java.util.Optional;

//@Repository
public interface KategorijaRepository extends JpaRepository<Kategorija, Long> {

    /*
    * @Query("SELECT k from Kategorija k WHERE k.pavadinimas = :pavadinimas")
    * Optional<User> findByPavadinimas(@Param("pavadinimas") String pavadinimas);
    * */
    Optional<Kategorija> findByPavadinimas(String pavadinimas);

    /*
     * @Query("SELECT CASE WHEN COUNT(k) > 0 THEN true ELSE false END
     * from Kategorija k
     * WHERE k.pavadinimas = :pavadinimas")
     * boolean existsByPavadinimas(@Param("pavadinimas") String pavadinimas);
     * */
    boolean existsByPavadinimas(String pavadinimas);

}
