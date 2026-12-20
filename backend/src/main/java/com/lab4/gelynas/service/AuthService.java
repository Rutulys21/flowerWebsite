package com.lab4.gelynas.service;

import com.lab4.gelynas.dto.AuthResponse;
import com.lab4.gelynas.dto.LoginRequest;
import com.lab4.gelynas.entity.User;
import com.lab4.gelynas.repository.UserRepository;
import com.lab4.gelynas.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;

@RequiredArgsConstructor
@Service
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder pwEncoder;
    private final JwtUtil jwtUtil;

//    public AuthResponse register(RegisterRequest request) {
//        if(userRepo.existsByUsername(request.getUsername())) {
//            throw new RuntimeException("Vartotojas jau egzistuoja su šitu vardu");
//        }
//
//        User user = new User();
//        user.setUsername(request.getUsername());
//        user.setPassword((pwEncoder.encode(request.getPassword())));
//        user.setRole("USER");
//
//        userRepo.save(user);
//
//        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
//        return new AuthResponse(token, user.getUsername(), user.getRole());
//    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepo.findByUsername(request.getUsername()).orElseThrow(() -> new RuntimeException("Varotojas nerastas"));

        if(!pwEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Neteisingas slaptažodis");
        }

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        return new AuthResponse(token, user.getUsername(), user.getRole());
    }
}

