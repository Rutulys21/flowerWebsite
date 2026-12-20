package com.lab4.gelynas.controller;

import com.lab4.gelynas.service.NuotraukaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.util.Map;

@RestController
@RequestMapping("/api/nuotraukos")
@RequiredArgsConstructor
public class NuotraukaController {

    private final NuotraukaService nuotraukaService;

    @PostMapping("/ikelti")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> ikelti(@RequestParam("failas") MultipartFile failas) {
        NuotraukaService.IkeltaNuotrauka ikeltaNuotrauka = nuotraukaService.issaugoti(failas);

        // sukuriame pilną URL pagal tai, iš kur atėjo užklausa
        // (lokaliai - http://localhost:8080/uploads/..., serveryje - https://jusudomenas.lt/uploads/...)
        String pilnasUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/uploads/")
                .path(ikeltaNuotrauka.bigFailoVardas())
                .toUriString();

        String miniUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/uploads/")
                .path(ikeltaNuotrauka.miniFailoVardas())
                .toUriString();

        return ResponseEntity.ok(Map.of("url", pilnasUrl, "thumbUrl", miniUrl));
    }

    @DeleteMapping("/{failoVardas}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> istrinti(@PathVariable String failoVardas) {
        nuotraukaService.istrinti(failoVardas);
        return ResponseEntity.noContent().build();
    }
}
