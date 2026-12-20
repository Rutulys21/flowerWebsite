package com.lab4.gelynas.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    // config faile nurodytas directory
    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // gauname absolutePath su Paths.get ir normalizacija
        String absolutePath = Paths.get(uploadDir).toAbsolutePath().normalize().toString();

        // registruojamas url tik tas kur yra uploads ir nurodoma fizinė vieta FAILŲ, o ne URl ar dar ko
        registry.addResourceHandler("/uploads/**").addResourceLocations("file:" + absolutePath + "/").setCachePeriod(300);

    }
}
