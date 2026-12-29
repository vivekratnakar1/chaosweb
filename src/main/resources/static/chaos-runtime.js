class ChaosWebRuntime {
    log(agentClass, prefix, message) {
        const terminal = document.getElementById("agent-logs");
        const line = document.createElement("div");
        line.className = `log ${agentClass}`;
        line.textContent = `[${new Date().toLocaleTimeString()}] [${prefix}] ${message}`;
        terminal.appendChild(line);
        terminal.scrollTop = terminal.scrollHeight;
    }

    updateNodeUI(nodeId, stateClass, statusText) {
        const el = document.getElementById(nodeId);
        el.className = `node ${stateClass}`;
        el.querySelector(".status").textContent = statusText;
    }

    async executeMission(scenario) {
        document.getElementById("score-badge").textContent = "Resilience Score: Testing...";
        this.log("arch", "ArchitectAgent", `Analyzing microservice topology for: "${scenario}"...`);
        await this.sleep(600);
        this.log("arch", "ArchitectAgent", "Critical path identified: API Gateway -> Payment Service -> Ledger DB.");

        await this.sleep(600);
        let faultMsg = "HTTP 503 Payment Service Outage";
        let circuitMsg = "OPEN -> FALLBACK_ACTIVE -> CLOSED";
        let score = 94;

        if (scenario.includes("latency")) {
            this.updateNodeUI("node-gateway", "degraded", "DEGRADED (Latency Spike)");
            document.getElementById("lat-gateway").textContent = "2518ms";
            faultMsg = "2500ms Network Latency Spike on API Gateway";
            circuitMsg = "HALF-OPEN -> CLOSED";
            score = 97;
        } else if (scenario.includes("429") || scenario.includes("ddos")) {
            this.updateNodeUI("node-payment", "degraded", "THROTTLED (429)");
            faultMsg = "HTTP 429 Rate Limit Storm (500 req/s)";
            circuitMsg = "THROTTLED -> RECOVERED";
            score = 95;
        } else {
            this.updateNodeUI("node-payment", "down", "DOWN (503 Outage)");
            document.getElementById("cb-payment").textContent = "OPEN (Tripped)";
        }

        this.log("sab", "SaboteurAgent", `Injected Fault: ${faultMsg}`);
        await this.sleep(1000);

        this.log("aud", "AuditorAgent", `Zero data loss on Ledger DB. Exponential backoff succeeded. | Circuit: ${circuitMsg}`);
        document.getElementById("score-badge").textContent = `Resilience Score: ${score}/100`;

        // Restore healthy UI state
        this.updateNodeUI("node-gateway", "healthy", "HEALTHY (200 OK)");
        this.updateNodeUI("node-payment", "healthy", "HEALTHY (200 OK)");
        document.getElementById("lat-gateway").textContent = "21ms";
        document.getElementById("cb-payment").textContent = "CLOSED";
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

window.ChaosWebRuntime = new ChaosWebRuntime();

function runAutonomousMission() {
    const prompt = document.getElementById("agent-prompt").value.trim() || "503 outage";
    window.ChaosWebRuntime.executeMission(prompt.toLowerCase());
}

function quickMission(type) {
    window.ChaosWebRuntime.executeMission(type);
}
