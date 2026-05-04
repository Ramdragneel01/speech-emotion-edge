# Architecture

## Objective

Deliver a browser-first SER application that performs emotion inference on-device, with production-ready runtime and deployment controls.

## Components

- `src/App.tsx`
  - upload UX, inference trigger, result presentation
- `src/inference/audioFeatures.ts`
  - deterministic feature extraction from PCM samples
- `src/inference/onnxSer.ts`
  - optional ONNX Runtime Web inference path (WASM execution provider)
- `src/inference/heuristicSer.ts`
  - local heuristic fallback classifier
- `src/inference/engine.ts`
  - mode selection and end-to-end inference orchestration
- `server/app.js`
  - express app with `/health` and `/ready`

## Inference Flow

1. User uploads audio file.
2. Browser decodes audio using Web Audio API.
3. Feature extractor computes acoustic summary values.
4. Engine tries ONNX model if configured.
5. If ONNX unavailable/fails, heuristic classifier runs.
6. UI renders top emotion + confidence distribution + features.

## Runtime Topology

- Browser executes all SER logic.
- Node/Express only serves static assets and operational endpoints.

## Design Decisions

- On-device-first inference to reduce privacy and latency concerns.
- ONNX path optional so local demos run without heavyweight model artifacts.
- Heuristic fallback keeps behavior deterministic for CI and testability.
