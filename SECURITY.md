# Security Policy

## Reporting

Please report vulnerabilities privately:

- ramprakashdhulipudi@gmail.com

Do not open public issues for undisclosed vulnerabilities.

## Threat Model (v0.1)

In scope:
- unsafe handling of untrusted uploaded audio files
- malicious model URL loading for ONNX artifacts
- accidental disclosure of user audio through logs/telemetry

Out of scope:
- full anti-spoof deepfake voice detection
- user authentication and authorization

## Baseline Controls

- Inference performed in browser, no audio upload backend by default
- No persistent audio storage in the server layer
- Static server exposes health/readiness only
- Environment-based model URL configuration

## Hardening Recommendations

- Pin model artifacts to trusted signed sources
- Add CSP + strict MIME checks for model and asset loading
- Add file size limits and type validation before decode
- Add runtime monitoring for repeated decode errors / abuse patterns
