package com.lab4.gelynas.service;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class LoginAttemptService {
    private static final int MAX_ATTEMPTS = 5;
    private static final long WINDOW = 15 * 60 * 1000; // 15 min
    private static final long BLOCKING_WINDOW = 5 * 60 * 1000; // 5 min ip block

    private static class Bandymai {
        int num = 0;
        long firstAttemptTime = Instant.now().toEpochMilli();
        long blockedTime = 0;
    }

    private final ConcurrentHashMap<String, Bandymai> ipBandymai = new ConcurrentHashMap<>();

    public boolean isBlocked(String ip) {
        Bandymai b = ipBandymai.get(ip);
        if (b == null) return false;

        long now = Instant.now().toEpochMilli();

        if (b.blockedTime > now ) return true;

        if (now - b.firstAttemptTime > WINDOW) {
            ipBandymai.remove(ip);
        }

        return false;
    }

    public long leftBlockedTime(String ip) {
        Bandymai b = ipBandymai.get(ip);
        if (b == null) return 0;
        long left = b.blockedTime - Instant.now().toEpochMilli();
        return Math.max(0, left / 1000);
    }

    public void registerFail(String ip) {
        long now = Instant.now().toEpochMilli();

        Bandymai b = ipBandymai.compute(ip, (key, current) -> {
            if (current == null || now - current.firstAttemptTime > WINDOW) {
                Bandymai naujas = new Bandymai();
                naujas.num = 1;
                naujas.firstAttemptTime = now;
                return naujas;
            }
            current.num++;
            return current;
        });

        if (b.num >= MAX_ATTEMPTS) {
            b.blockedTime = now + BLOCKING_WINDOW;
        }
    }

    public void registerSuccess(String ip) {
        ipBandymai.remove(ip);
    }
}
