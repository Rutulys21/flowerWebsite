package com.lab4.gelynas.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import net.coobird.thumbnailator.Thumbnails;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Set;
import java.util.UUID;

@Service
public class NuotraukaService {

    @Value("${app.upload.dir}")
    private String uploadDir;

    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png", "image/webp");
    private static final long MAX_SIZE_BYTES= 12L * 1024 * 1024; // 12 MB
    private static int MAX_PLOTIS = 1920;
    private static int MAX_AUKSTIS = 1920;
    private static final double MAX_KOKYBE = 0.88;


    private static int MIN_MAX_PLOTIS = 640;
    private static int MIN_MAX_AUKSTIS = 640;
    private static final double MIN_MAX_KOKYBE = 0.82;


    public record IkeltaNuotrauka(String bigFailoVardas, String miniFailoVardas) {}



    public IkeltaNuotrauka issaugoti(MultipartFile failas) {
        if (failas == null || failas.isEmpty()) {
            throw new RuntimeException("Failas tuščias arba nepasirinktas");
        }

        if (failas.getSize() > MAX_SIZE_BYTES) {
            throw new RuntimeException("Failas per didelis (maksimalus dydis 12 MB)");
        }

        String type = failas.getContentType();
        if (type == null || !ALLOWED_TYPES.contains(type)) {
            throw new RuntimeException("Leidžiami tik JPG, PNG arba WEBP formato failai");
        }

        String pagrindas = UUID.randomUUID().toString();
        String pilnasVardas = pagrindas + ".jpg";
        String miniVardas = pagrindas + "_thumb" + ".jpg";

        try {
            Path directory = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(directory);

            Path pilnasKelias = saugusKelias(directory, pilnasVardas);
            Path miniKelias = saugusKelias(directory, miniVardas);

            // failo baitus reikia perskaityti į atmintį, nes InputStream
            // naudojamas du kartus (pilnai ir mini versijai generuoti)
            byte[] baitai = failas.getBytes();

            BufferedImage originalas = ImageIO.read(new ByteArrayInputStream(baitai));

            int origPlotis = originalas.getWidth();
            int origAukstis = originalas.getHeight();

            double pilnasKoef = Math.min(1.0, Math.min((double) MAX_PLOTIS / origPlotis, (double) MAX_AUKSTIS / origAukstis));
            double miniKoef = Math.min(1.0, Math.min((double) MIN_MAX_PLOTIS / origPlotis, (double) MIN_MAX_AUKSTIS / origAukstis));

            try (InputStream is1 = new java.io.ByteArrayInputStream(baitai)) {
                Thumbnails.of(is1)
                        .scale(pilnasKoef)
                        .outputFormat("jpg")
                        .outputQuality(MAX_KOKYBE)
                        .toFile(pilnasKelias.toFile());

            }

            try (InputStream in2 = new java.io.ByteArrayInputStream(baitai)) {
                Thumbnails.of(in2)
                        .scale(miniKoef)
                        .outputFormat("jpg")
                        .outputQuality(MIN_MAX_KOKYBE)
                        .toFile(miniKelias.toFile());
            }

            return new IkeltaNuotrauka(pilnasVardas, miniVardas);


        } catch (IOException e) {
            throw new RuntimeException("Nepavyko išsaugoti failo: " + e.getMessage());
        }
    }

    private Path saugusKelias(Path directory, String failoVardas) {
        Path kelias = directory.resolve(failoVardas).normalize();
        if(!kelias.getParent().equals(directory)) {
            throw new RuntimeException("Neteisingas failo pavadinimas");
        }
        return kelias;
    }

    public void istrinti(String failoVardas) {
        if (failoVardas == null || failoVardas.isBlank()) return;

        try {
            Path directory = Paths.get(uploadDir).toAbsolutePath().normalize();
            Path failas = directory.resolve(failoVardas).normalize();
            // saugumas: neleidžiam išeiti už uploads katalogo (path traversal apsauga)
            if (!failas.getParent().equals(directory)) return;
            Files.deleteIfExists(failas);


            String miniFailas = pridetiMiniPriesaga(failoVardas);
            if(miniFailas != null) {
                Path miniVardas = directory.resolve(miniFailas).normalize();
                if(miniVardas.getParent().equals(directory)) {
                    Files.deleteIfExists(miniVardas);
                }
            }

        } catch (IOException ignored) {
            // jei nepavyko ištrinti seno failo - nesvarbu, naujas vis tiek bus įkeltas
        }
    }

    public void istrintiPagalUrl(String url) {
        if (url == null || url.isBlank()) return;
        String failoVardas = url.substring(url.lastIndexOf("/") + 1);
        istrinti(failoVardas);
    }

    public String pridetiMiniPriesaga(String failoVardas) {
        if(failoVardas.lastIndexOf(".") < 0) {return null;}

        return failoVardas.substring(0, failoVardas.lastIndexOf(".")) + "_thumb" + failoVardas.substring(failoVardas.lastIndexOf("."));

    }
}
