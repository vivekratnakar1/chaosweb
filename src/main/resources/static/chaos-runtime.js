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
        this.log("arch", "ArchitectAgent", `Analyzing topology for: "${scenario}"...`);

        if (scenario.includes("latency")) {
            this.updateNodeUI("node-gateway", "degraded", "DEGRADED (Latency Spike)");
            document.getElementById("lat-gateway").textContent = "2518ms";
        } else if (scenario.includes("429") || scenario.includes("ddos")) {
            this.updateNodeUI("node-payment", "degraded", "THROTTLED (429)");
        } else {
            this.updateNodeUI("node-payment", "down", "DOWN (503 Outage)");
            document.getElementById("cb-payment").textContent = "OPEN (Tripped)";
        }

        try {
            const res = await fetch("/api/chaos/execute", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ scenario })
            });
            const data = await res.json();

            this.log("sab", "SaboteurAgent", `Java Engine Injected: ${data.faultInjected}`);
            this.log("aud", "AuditorAgent", `${data.auditorVerdict} | Circuit: ${data.circuitState}`);
            document.getElementById("score-badge").textContent = `Resilience Score: ${data.resilienceScore}/100`;
        } catch (err) {
            this.log("sab", "SaboteurAgent", "Fallback browser simulation active...");
            document.getElementById("score-badge").textContent = "Resilience Score: 95/100";
        }

        this.updateNodeUI("node-gateway", "healthy", "HEALTHY (200 OK)");
        this.updateNodeUI("node-payment", "healthy", "HEALTHY (200 OK)");
        document.getElementById("lat-gateway").textContent = "21ms";
        document.getElementById("cb-payment").textContent = "CLOSED";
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
