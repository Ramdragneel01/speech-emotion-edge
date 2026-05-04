import type { InferenceSession, Tensor } from "onnxruntime-web";

import { AudioFeatures, EmotionDistribution } from "../types";

const LABELS: Array<keyof EmotionDistribution> = ["calm", "happy", "angry", "sad", "neutral"];

function softmax(values: number[]): number[] {
    const max = Math.max(...values);
    const exps = values.map((v) => Math.exp(v - max));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((v) => v / sum);
}

export interface OnnxModel {
    infer(features: AudioFeatures): Promise<EmotionDistribution>;
}

export async function tryCreateOnnxModel(modelUrl: string | undefined): Promise<OnnxModel | null> {
    if (!modelUrl) return null;

    try {
        const ort = await import("onnxruntime-web");
        const session: InferenceSession = await ort.InferenceSession.create(modelUrl, {
            executionProviders: ["wasm"]
        });

        return {
            async infer(features: AudioFeatures): Promise<EmotionDistribution> {
                const inputData = new Float32Array([
                    features.rms,
                    features.zeroCrossingRate,
                    features.meanAbsDiff,
                    features.dynamicRange,
                    features.durationSeconds
                ]);
                const tensor: Tensor = new ort.Tensor("float32", inputData, [1, 5]);

                const inputName = session.inputNames[0];
                const outputName = session.outputNames[0];
                const output = await session.run({ [inputName]: tensor });
                const logits = Array.from(output[outputName].data as Float32Array);
                const probs = softmax(logits.slice(0, LABELS.length));

                return LABELS.reduce((acc, label, idx) => {
                    acc[label] = probs[idx] ?? 0;
                    return acc;
                }, {} as EmotionDistribution);
            }
        };
    } catch {
        return null;
    }
}
