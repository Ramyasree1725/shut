# CodeArena Isolated Judge Service

This service runs untrusted code submissions separately from the main Express API server.

## Security Architecture
- Runs as a standalone microservice (`PORT=5001`) or inside Docker with `--network none`, CPU/memory caps, and non-root user.
- For production deployments, CodeArena's backend also supports managed **Judge0 CE / RapidAPI** by setting `JUDGE0_API_URL` in `backend/.env`.
- Supports **Python 3**, **JavaScript (Node.js)**, **C++17 (g++)**, and **Java 17 (javac/java)**.
