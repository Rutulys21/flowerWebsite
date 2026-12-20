package com.lab4.gelynas.controller;

import com.lab4.gelynas.dto.GalerijaDto;
import com.lab4.gelynas.dto.GalerijaResponse;
import com.lab4.gelynas.service.GalerijaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/galerija")
public class GalerijaController {

    private final GalerijaService galerijaService;

    @GetMapping
    public ResponseEntity<List<GalerijaDto>> getAllActive() {
        return ResponseEntity.ok(galerijaService.getAllActive());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GalerijaDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(galerijaService.getById(id));
    }

//    @GetMapping("/admin/search")
//    public ResponseEntity<List<GalerijaDto>> getByName(@RequestParam String name) {
//        return ResponseEntity.ok(galerijaService.getByName(name));
//    }


    @GetMapping("/admin/all")
    public ResponseEntity<List<GalerijaDto>> getAll() {
        return ResponseEntity.ok(galerijaService.getAll());
    }

    @PostMapping
    public ResponseEntity<GalerijaDto> create(@Valid @RequestBody GalerijaResponse dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(galerijaService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GalerijaDto> update(@PathVariable Long id,
                                              @Valid @RequestBody GalerijaResponse dto) {
        return ResponseEntity.ok(galerijaService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        galerijaService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/active")
    public ResponseEntity<Void> setActive(@PathVariable Long id,
                                          @RequestParam boolean active) {
        galerijaService.setActive(id, active);
        return ResponseEntity.ok().build();
    }
}