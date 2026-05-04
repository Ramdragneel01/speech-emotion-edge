# Runbook

## Service

- default runtime port: 8094
- health endpoint: `GET /health`
- readiness endpoint: `GET /ready`

## Start (Local)

```bash
npm install
npm run build
npm run serve
```

## Start (Docker)

```bash
docker compose up --build
```

## Verify

```bash
curl http://localhost:8094/health
curl http://localhost:8094/ready
```

## Incident Playbooks

### Inference always returns heuristic mode

1. Verify `VITE_SER_MODEL_URL` points to a reachable ONNX file.
2. Confirm model input/output shape matches engine expectations.
3. Open browser console and inspect ONNX runtime load errors.

### Uploaded file fails to analyze

1. Check browser audio codec compatibility.
2. Ensure file is valid audio and not zero-length.
3. Inspect decode errors from Web Audio API.

### Service endpoint down

1. Confirm static build exists in `dist/`.
2. Restart `npm run serve` process.
3. Check container logs if running in Docker.
