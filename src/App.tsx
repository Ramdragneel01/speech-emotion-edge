import { useMemo, useState } from "react";

import { EmotionBars } from "./components/EmotionBars";
import { runSerInference } from "./inference/engine";
import { InferenceResult } from "./types";

async function decodeAudio(file: File): Promise<AudioBuffer> {
    const arrayBuffer = await file.arrayBuffer();
    const ctx = new AudioContext();
    const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
    await ctx.close();
    return decoded;
}

function FeaturePill({ label, value }: { label: string; value: string }) {
    return (
        <div className="feature-pill">
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    );
}

export default function App() {
    const [file, setFile] = useState<File | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [result, setResult] = useState<InferenceResult | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const modelUrl = (import.meta.env.VITE_SER_MODEL_URL as string | undefined) || undefined;

    const topConfidence = useMemo(() => {
        if (!result) return 0;
        return Math.round((result.distribution[result.topEmotion] ?? 0) * 1000) / 10;
    }, [result]);

    async function onAnalyze() {
        if (!file) return;
        setBusy(true);
        setError(null);

        try {
            const buffer = await decodeAudio(file);
            const next = await runSerInference(buffer, modelUrl);
            setResult(next);
        } catch (err) {
            setError((err as Error).message || "Failed to analyze audio file.");
        } finally {
            setBusy(false);
        }
    }

    function onFileChange(nextFile: File | null) {
        setFile(nextFile);
        setResult(null);
        setError(null);

        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
            setAudioUrl(null);
        }

        if (nextFile) {
            setAudioUrl(URL.createObjectURL(nextFile));
        }
    }

    return (
        <main className="page">
            <section className="hero">
                <p className="eyebrow">On-device Speech Emotion Recognition</p>
                <h1>Speech Emotion Edge</h1>
                <p>
                    Browser-first SER reference app with optional ONNX/WASM inference and deterministic heuristic fallback.
                    Upload a clip and inspect emotion confidence, extracted acoustic features, and inference mode.
                </p>
            </section>

            <section className="panel controls">
                <div className="file-input-wrap">
                    <label htmlFor="audio-file">Audio File</label>
                    <input
                        id="audio-file"
                        type="file"
                        accept="audio/*"
                        onChange={(e) => onFileChange(e.currentTarget.files?.[0] ?? null)}
                    />
                </div>
                <button onClick={onAnalyze} disabled={!file || busy}>
                    {busy ? "Analyzing..." : "Analyze Emotion"}
                </button>
            </section>

            {audioUrl && (
                <section className="panel">
                    <h2>Preview</h2>
                    <audio controls src={audioUrl} />
                </section>
            )}

            {error && (
                <section className="panel error">
                    <strong>Analysis failed:</strong> {error}
                </section>
            )}

            {result && (
                <section className="panel results">
                    <div className="results-header">
                        <div>
                            <h2>Prediction</h2>
                            <p>
                                Top emotion: <strong>{result.topEmotion}</strong> ({topConfidence}%)
                            </p>
                        </div>
                        <div className="mode">Mode: {result.mode}</div>
                    </div>

                    <EmotionBars distribution={result.distribution} />

                    <div className="feature-grid">
                        <FeaturePill label="RMS" value={result.features.rms.toFixed(4)} />
                        <FeaturePill label="Zero Crossing" value={result.features.zeroCrossingRate.toFixed(4)} />
                        <FeaturePill label="Mean Abs Diff" value={result.features.meanAbsDiff.toFixed(4)} />
                        <FeaturePill label="Dynamic Range" value={result.features.dynamicRange.toFixed(4)} />
                        <FeaturePill label="Duration (s)" value={result.features.durationSeconds.toFixed(2)} />
                    </div>
                </section>
            )}
        </main>
    );
}
