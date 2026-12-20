package com.lab4.gelynas.controller;

import com.lab4.gelynas.entity.Preke;
import com.lab4.gelynas.service.PrekeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.lab4.gelynas.entity.PrekesNuotrauka;
import java.util.Map;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/prekes")
@RequiredArgsConstructor
public class PrekeController {

    private final PrekeService prekeService;

    @GetMapping
    public ResponseEntity<List<Preke>> getAll() {
        return ResponseEntity.ok(prekeService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Preke> getById(@PathVariable Long id) {
        return ResponseEntity.ok(prekeService.getById(id));
    }

    @GetMapping("/paieska")
    public ResponseEntity<List<Preke>> search(@RequestParam String q) {
        return ResponseEntity.ok(prekeService.search(q));
    }

    @GetMapping("/kategorija/{kategorija}")
    public ResponseEntity<List<Preke>> getByKategorija(@PathVariable String kategorija) {
        return ResponseEntity.ok(prekeService.getByKategorija(kategorija));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Preke> create(@Valid @RequestBody Preke preke) {
        return ResponseEntity.ok(prekeService.create(preke));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Preke> update(@PathVariable Long id, @Valid @RequestBody Preke preke) {
        return ResponseEntity.ok(prekeService.update(id, preke));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        prekeService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/atnaujinta")
    public ResponseEntity<LocalDateTime> getLastUpdated() {
        return ResponseEntity.ok(prekeService.getLastUpdated());
    }

    @PostMapping("/{id}/nuotraukos")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PrekesNuotrauka> addNuotrauka(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(prekeService.addNuotrauka(id, body.get("url")));
    }

    @DeleteMapping("/nuotraukos/{nuotraukaId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteNuotrauka(@PathVariable Long nuotraukaId) {
        prekeService.deleteNuotrauka(nuotraukaId);
        return ResponseEntity.noContent().build();


    }
}
