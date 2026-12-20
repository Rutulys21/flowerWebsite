package com.lab4.gelynas.controller;

import com.lab4.gelynas.entity.Preke;
import com.lab4.gelynas.repository.GalerijaRepository;
import com.lab4.gelynas.repository.PrekeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.format.DateTimeFormatter;

@RequiredArgsConstructor
@RestController
public class SitemapController {
    @Value("${app.base-url:https://www.sauliausgeles.com}")
    private String bazinisUrl;
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ISO_LOCAL_DATE;

    private final PrekeRepository prekeRepo;
    private final GalerijaRepository galerijaRepo;

    @GetMapping(value = "/sitemap.xml", produces = MediaType.APPLICATION_XML_VALUE)
    public ResponseEntity<String> sitemap() {
        StringBuilder xml = new StringBuilder();
        xml.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
        xml.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");

        pridetiUrl(xml, "", "1.0", "daily");
        pridetiUrl(xml, "/galerija", "0.7", "weekly");

        for(Preke preke : prekeRepo.findAll()) {
            String lastmod = preke.getAtnaujinta() != null ? preke.getAtnaujinta().format(DATE_FORMAT) : null;
            pridetiUrl(xml, "/preke/" + preke.getId(), "0.8", lastmod);
        }

        xml.append("</urlset>\n");

        return ResponseEntity.ok()
                .header("Content-Type", "application/xml;charset=UTF-8")
                .body(xml.toString());
    }

    private void pridetiUrl(StringBuilder xml, String path, String priority, String changefreq) {
        pridetiUrl(xml, path, priority, changefreq, null);
    }

    private void pridetiUrl(StringBuilder xml, String path, String priority, String changefreq, String lastmod) {
        xml.append("  <url>\n");
        xml.append("    <loc>").append(bazinisUrl).append(path).append("</loc>\n");
        if (lastmod != null) {
            xml.append("    <lastmod>").append(lastmod).append("</lastmod>\n");
        }
        xml.append("    <changefreq>").append(changefreq).append("</changefreq>\n");
        xml.append("    <priority>").append(priority).append("</priority>\n");
        xml.append("  </url>\n");

    }
}
