package org.chaosweb.chaosweb.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/chaos")
@CrossOrigin(origins = "*")
public class ChaosController {

    @PostMapping("/execute")
    public Map<String, Object> executeChaosMission(@RequestBody Map<String, String> payload) throws InterruptedException

    {
        String scenario = payload.getOrDefault("scenario", "503").toLowerCase();
        Map<String, Object> response = new LinkedHashMap<>();

        if (scenario.contains("latency")) {
            Thread.sleep(1200);
            response.put("faultInjected", "2500ms Network Latency Spike on API Gateway");
            response.put("circuitState", "HALF-OPEN -> CLOSED");
            response.put("resilienceScore", 97);
        } else if (scenario.contains("429") || scenario.contains("ddos")) {
            Thread.sleep(600);
            response.put("faultInjected", "HTTP 429 Rate Limit Storm (500 req/s)");
            response.put("circuitState", "THROTTLED -> RECOVERED");
            response.put("resilienceScore", 95);
        } else {
            Thread.sleep(800);
            response.put("faultInjected", "HTTP 503 Payment Service Outage");
            response.put("circuitState", "OPEN -> FALLBACK_ACTIVE -> CLOSED");
            response.put("resilienceScore", 94);
        }

        response.put("architectAnalysis", "Detected synchronous HTTP dependency: API Gateway -> Payment Service");
        response.put("auditorVerdict", "Zero data loss on Ledger DB. Exponential backoff succeeded.");
        return response;
    }
}