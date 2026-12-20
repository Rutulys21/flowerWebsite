package com.lab4.gelynas.controller;


import com.lab4.gelynas.entity.Kategorija;
import com.lab4.gelynas.service.KategorijaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/kategorijos")
public class KategorijaController {
    private final KategorijaService kategorijaService;

    @GetMapping
    public ResponseEntity<List<Kategorija>> getAll() {
        return ResponseEntity.ok(kategorijaService.getAll());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Kategorija> create(@Valid @RequestBody Kategorija kategorija) {
        return ResponseEntity.status(HttpStatus.CREATED).body(kategorijaService.create(kategorija));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Kategorija> update(@PathVariable Long id,
                                             @Valid @RequestBody Kategorija kategorija) {
        return ResponseEntity.ok(kategorijaService.update(id, kategorija));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        kategorijaService.delete(id);
        return ResponseEntity.noContent().build();
    }

}
