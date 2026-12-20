package com.lab4.gelynas.service;

import com.lab4.gelynas.dto.GalerijaDto;
import com.lab4.gelynas.dto.GalerijaResponse;
import com.lab4.gelynas.entity.Galerija;
import com.lab4.gelynas.repository.GalerijaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GalerijaService {
    private final GalerijaRepository galerijaRepository;

    public List<GalerijaDto> getAllActive() {
        return galerijaRepository.findAllByAktyvusTrueOrderBySukurtaDataAsc().stream().map(this::toDto).toList();
    }

    public GalerijaDto getById(Long id) {
        return galerijaRepository.findById(id)
                .map(this::toDto)
                .orElseThrow(() -> new RuntimeException("Galerijos įrašas nerastas: " + id));
    }

//    public List<GalerijaDto> getByName(String name) {
//        return galerijaRepository.findByPavadinimasContainsIgnoreCase(name).stream().map(this::toDto).toList();
//    }

    public List<GalerijaDto> getAll() {
        return galerijaRepository.findAll(Sort.by(Sort.Direction.ASC, "sukurtaData")).stream().map(this::toDto).toList();
    }

    public GalerijaDto create(GalerijaResponse dto) {
        Galerija galerija = new Galerija();
        galerija.setPavadinimas(dto.getPavadinimas());
        galerija.setAprasymas(dto.getAprasymas());
        galerija.setNuotraukosUrl(dto.getNuotraukosUrl());
        return toDto(galerijaRepository.save(galerija));
    }

    public GalerijaDto update(Long id, GalerijaResponse dto) {
        Galerija galerija = galerijaRepository.findById(id).orElseThrow( () -> new RuntimeException("Galerjos įrašas nerastas "+ id));
        galerija.setPavadinimas(dto.getPavadinimas());
        galerija.setAprasymas(dto.getAprasymas());
        galerija.setNuotraukosUrl(dto.getNuotraukosUrl());
        return toDto(galerijaRepository.save(galerija));
    }

    public void delete(Long id) {
        if(!galerijaRepository.existsById(id)) {
            throw new RuntimeException("Galerijos įrašas nerastas" + id);
        }
        galerijaRepository.deleteById(id);
    }

    public void setActive(Long id, boolean active) {
        Galerija galerija = galerijaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Galerijos įrašas nerastas: " + id));
        galerija.setAktyvus(active);
        galerijaRepository.save(galerija);
    }

    private GalerijaDto toDto(Galerija galerija) {
        return new GalerijaDto(galerija.getId(), galerija.getPavadinimas(), galerija.getAprasymas(), galerija.getNuotraukosUrl(), galerija.getSukurtaData(), galerija.isAktyvus());
    }
}
