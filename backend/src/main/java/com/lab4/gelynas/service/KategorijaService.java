package com.lab4.gelynas.service;

import com.lab4.gelynas.entity.Kategorija;
import com.lab4.gelynas.repository.KategorijaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class KategorijaService {
    private final KategorijaRepository kategorijaRepo;

    public List<Kategorija> getAll() {
        return kategorijaRepo.findAll();
    }

    public Kategorija create(Kategorija kategorija) {
        if(kategorijaRepo.existsByPavadinimas(kategorija.getPavadinimas())) {
            throw new RuntimeException("Kategorija jau egzistuoja");
        }

        return kategorijaRepo.save(kategorija);
    }

    public Kategorija update(Long id, Kategorija atnaujinta) {
        Kategorija kategorija = kategorijaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Kategorija nerasta"));

        if (kategorijaRepo.existsByPavadinimas(atnaujinta.getPavadinimas())) {
            throw new RuntimeException("Toks pavadinimas jau egzistuoja");
        }

        kategorija.setPavadinimas(atnaujinta.getPavadinimas());
        return kategorijaRepo.save(kategorija);
    }

    public void delete(Long id) {
        Kategorija kategorija = kategorijaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Kategorija nerasta"));
        kategorijaRepo.delete(kategorija);
    }

}
