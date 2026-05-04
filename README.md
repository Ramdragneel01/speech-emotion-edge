# speech-emotion-edge

On-device Speech Emotion Recognition (SER) reference app for the browser with optional ONNX/WebAssembly inference and deterministic heuristic fallback.

[![CI](https://github.com/Ramdragneel01/speech-emotion-edge/actions/workflows/ci.yml/badge.svg)](https://github.com/Ramdragneel01/speech-emotion-edge/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Why

Speech-emotion prototypes often depend on server-side inference, which increases latency and data exposure risk. This project keeps inference on-device:

- Browser-only audio decode and feature extraction
- Optional `onnxruntime-web` model execution via WASM
- Deterministic heuristic fallback when no ONNX model is available
- Operational shell with `/health` and `/ready`

## Features

- Upload audio files and preview in-app
- Extract acoustic features (RMS, zero-crossing rate, mean absolute diff, dynamic range, duration)
- Predict emotion distribution over:
  - calm
  - happy
  - angry
  - sad
  - neutral
- Runtime mode indicator:
  - `onnx-wasm` when ONNX model is loaded
  - `heuristic` fallback otherwise

## Quick Start

```bash
npm install
npm run dev
```

Open: http://localhost:3004

## Environment

Copy `.env.example` to `.env` and configure:

- `VITE_SER_MODEL_URL` path/URL to ONNX model
- `PORT` server port for production static hosting

## Build + Serve

```bash
npm run build
npm run serve
```

Production server defaults to `http://localhost:8094`.

## Docker

```bash
docker compose up --build
```

Service URL: http://localhost:8094

## Testing

```bash
npm run test
npm run test:coverage
```

Current baseline: 8 passing tests.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) and [docs/assets/architecture.mmd](docs/assets/architecture.mmd).

## Security + Ops

- Security policy: [SECURITY.md](SECURITY.md)
- Runbook: [docs/RUNBOOK.md](docs/RUNBOOK.md)

## Roadmap

- Integrate calibrated SER ONNX model trained from `speech-emotion-v2`
- Add microphone recording mode with streaming inference
- Add per-device model performance telemetry
- Add multilingual emotion calibration profiles

## License

MIT
