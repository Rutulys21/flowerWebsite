package com.lab4.gelynas.controller;


import com.lab4.gelynas.dto.AuthResponse;
import com.lab4.gelynas.dto.LoginRequest;
import com.lab4.gelynas.service.AuthService;
import com.lab4.gelynas.service.LoginAttemptService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final LoginAttemptService loginAttemptService;

//    @PostMapping("/register")
//    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
//        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
//    }


    //ResponseEntity<?> – tai būtina, nes dabar metodas gali grąžinti arba AuthResponse (sėkmė), arba Map su klaidos žinute (blokavimo atveju)
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request, HttpServletRequest httpRequest) {
        String ip = getIp(httpRequest);

        if(loginAttemptService.isBlocked(ip)) {
            long secondsLeft = loginAttemptService.leftBlockedTime(ip);
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(Map.of("message", "Per daug nesėkmingų bandymų. Bandykite po " + secondsLeft + " sek."));
        }

        try {
            AuthResponse response = authService.login(request);
            loginAttemptService.registerSuccess(ip);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            loginAttemptService.registerFail(ip);
            throw e;
        }
    }

    private String getIp(HttpServletRequest request) {
        // X-Forwarded-For naudojamas, kai serveris stovi už reverse proxy (nginx ir pan.)
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
