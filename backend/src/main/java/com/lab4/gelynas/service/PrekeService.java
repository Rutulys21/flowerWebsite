package com.lab4.gelynas.service;

import com.lab4.gelynas.entity.Preke;
import com.lab4.gelynas.entity.User;
import com.lab4.gelynas.entity.Kategorija;
import com.lab4.gelynas.repository.KategorijaRepository;
import com.lab4.gelynas.repository.PrekeRepository;
import com.lab4.gelynas.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import com.lab4.gelynas.entity.PrekesNuotrauka;
import com.lab4.gelynas.repository.PrekesNuotraukaRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PrekeService {

    private final PrekeRepository prekeRepository;
    private final KategorijaRepository kategorijaRepository;
    private final NuotraukaService nuotraukaService;
    private final PrekesNuotraukaRepository prekesNuotraukaRepository;

    public List<Preke> getAll() {
        return prekeRepository.findAll(Sort.by(Sort.Direction.ASC, "sukurtaData"));
    }

    public Preke getById(Long id) {
        return prekeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prekė nerasta"));
    }

    public List<Preke> search(String paieska) {
        return prekeRepository.findByPavadinimasContainingIgnoreCaseOrderBySukurtaDataAsc(paieska);
    }

    public List<Preke> getByKategorija(String kategorija) {
        return prekeRepository.findByKategorijaPavadinimasOrderBySukurtaDataAsc(kategorija);
    }

    public Preke create(Preke preke) {
        if (preke.getKategorija() != null && preke.getKategorija().getPavadinimas() != null) {
            Kategorija kategorija = kategorijaRepository
                    .findByPavadinimas(preke.getKategorija().getPavadinimas())
                    .orElseThrow(() -> new RuntimeException("Kategorija nerasta"));
            preke.setKategorija(kategorija);
        }

        if(!preke.isPasiekiama()) {
            preke.setKiekis(0);
        }

        return prekeRepository.save(preke);
    }

    public Preke update(Long id, Preke atnaujinta) {
        Preke preke = prekeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prekė nerasta"));

        preke.setPavadinimas(atnaujinta.getPavadinimas());
        preke.setAprasymas(atnaujinta.getAprasymas());
        preke.setKaina(atnaujinta.getKaina());
        preke.setPasiekiama(atnaujinta.isPasiekiama());

        preke.setKiekis(atnaujinta.isPasiekiama() ? atnaujinta.getKiekis() : 0);

        String senaNuotrauka = preke.getNuotrauka();
        String naujaNuotrauka = atnaujinta.getNuotrauka();
        if(senaNuotrauka != null && !senaNuotrauka.equals(naujaNuotrauka)) {
            nuotraukaService.istrintiPagalUrl(senaNuotrauka);
        }
        preke.setNuotrauka(naujaNuotrauka);

        if (atnaujinta.getKategorija() != null && atnaujinta.getKategorija().getPavadinimas() != null) {
            Kategorija kategorija = kategorijaRepository
                    .findByPavadinimas(atnaujinta.getKategorija().getPavadinimas())
                    .orElseThrow(() -> new RuntimeException("Kategorija nerasta"));
            preke.setKategorija(kategorija);
        }

        return prekeRepository.save(preke);
    }

    public void delete(Long id) {
        Preke preke = prekeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prekė nerasta"));
        nuotraukaService.istrintiPagalUrl(preke.getNuotrauka());
        preke.getPapildomosNuotraukos().forEach(n -> nuotraukaService.istrintiPagalUrl(n.getUrl()));
        prekeRepository.delete(preke);
    }

    public LocalDateTime getLastUpdated() {
        return prekeRepository.findLastUpdated();
    }

    public PrekesNuotrauka addNuotrauka(Long prekeId, String url) {
        Preke preke = prekeRepository.findById(prekeId).orElseThrow(() -> new RuntimeException("Prekė nerasta"));

        PrekesNuotrauka nuotrauka = new PrekesNuotrauka();
        nuotrauka.setUrl(url);
        nuotrauka.setEiliskumas(preke.getPapildomosNuotraukos().size());
        nuotrauka.setPreke(preke);

        return prekesNuotraukaRepository.save(nuotrauka);
    }


    @Transactional
    public void deleteNuotrauka(Long nuotraukaId) {
        PrekesNuotrauka nuotrauka = prekesNuotraukaRepository.findById(nuotraukaId).orElseThrow(() -> new RuntimeException("Nuotrauka nerasta"));
        nuotraukaService.istrintiPagalUrl(nuotrauka.getUrl());
        Preke preke = nuotrauka.getPreke();
        preke.getPapildomosNuotraukos().remove(nuotrauka);
    }
}
