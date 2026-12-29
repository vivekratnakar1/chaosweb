# ⚡ ChaosWeb — Autonomous Browser-Native Multi-Agent Chaos & Resilience Simulator

[![Open Agentic Web](https://shields.io)](./src/main/resources/static/agent-manifest.json)
[![Java](https://shields.io)](https://openjdk.org)
[![Spring Boot](https://shields.io)](https://spring.io)
[![Docker](https://shields.io)](./Dockerfile)

**ChaosWeb** is an autonomous, browser-native multi-agent chaos engineering and resilience verification portal built for the **Cognizant Open Agentic Web Challenge**. It enables developers and external web agents to simulate distributed system failures, observe circuit-breaker recovery in real time, and audit microservice resilience without complex server-side infrastructure.

---

## 🏗️ Multi-Agent Architecture

ChaosWeb orchestrates three specialized autonomous agents directly inside the browser runtime (`chaos-runtime.js`), backed by a **Java Spring Boot** fault-injection engine:

```text
+-------------------------------------------------------------------+

|                     Browser Agentic Runtime                       |
|  [Architect Agent] ---> [Saboteur Agent] ---> [Auditor Agent]     |
+---------------------------------+---------------------------------+
                                  | POST /api/chaos/execute
                                  v
+-------------------------------------------------------------------+

|               Java Spring Boot Resilience Engine                  |
|   HTTP 503 Outage | 2500ms Latency Spike | HTTP 429 Rate Limit    |
+-------------------------------------------------------------------+
```

1. **Architect Agent (`architect_agent`):** Inspects the live microservice mesh (`API Gateway` → `Payment Service` → `Ledger DB`) to identify synchronous bottlenecks and single points of failure.
2. **Saboteur Agent (`saboteur_agent`):** Dispatches controlled fault payloads (`HTTP 503`, `HTTP 429`, and `2500ms` latency spikes) to target services.
3. **Auditor Agent (`auditor_agent`):** Verifies circuit-breaker state transitions (`CLOSED` → `OPEN` → `HALF-OPEN`), validates exponential-backoff recovery, and calculates a real-time **Resilience Score** (`0–100`).

---

## 🌐 Open Agentic Web Compliance & Interoperability

ChaosWeb adheres to the [Open Agentic Web Specification](https://github.com):
* **Public Agent Manifest:** Exposed at `/agent-manifest.json`, declaring agent roles, tools (`inspectTopology`, `injectFault`, `auditRecovery`), and capabilities.
* **Browser-Native Runtime:** Exposed at `/chaos-runtime.js` and bound to `window.ChaosWebRuntime`, allowing external agentic websites to programmatically trigger resilience audits.

---

## 📂 Project Structure

```text
chaosweb/
├── Dockerfile                                        # Multi-stage container build for cloud deployment
├── pom.xml                                           # Maven configuration (Java 17 + Spring Web)
└── src/main/
    ├── java/org/chaosweb/chaosweb/
    │   ├── ChaoswebApplication.java                  # Spring Boot entry point
    │   └── controller/
    │       └── ChaosController.java                  # REST API for fault simulation & scoring
    └── resources/static/
        ├── index.html                                # Dark-mode telemetry & service mesh UI
        ├── agent-manifest.json                       # Public Open Agentic Web manifest
        └── chaos-runtime.js                          # Client-side multi-agent execution engine
```

---

## 🚀 Local Setup & Execution

### Prerequisites
* **Java Development Kit (JDK) 17+**
* **Maven 3.8+** (or included `./mvnw` wrapper)

### Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com
   cd chaosweb
   ```
2. Start the Spring Boot server:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(On Windows PowerShell/CMD, run `.\mvnw.cmd spring-boot:run`)*
3. Open your browser and verify the endpoints:
   * **Dashboard UI:** `http://localhost:8080`
   * **Agent Manifest:** `http://localhost:8080/agent-manifest.json`
   * **Browser Runtime:** `http://localhost:8080/chaos-runtime.js`

---

## 🐳 Docker Deployment

Build and run the containerized application on any cloud platform (Render, Railway, AWS):

```bash
docker build -t chaosweb .
docker run -p 8080:8080 chaosweb
```

---

## 📜 License
Built for the **Cognizant Open Agentic Web Challenge (2026–2027)**. Intellectual property remains with the author.
