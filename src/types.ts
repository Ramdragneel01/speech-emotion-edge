export type EmotionLabel = "calm" | "happy" | "angry" | "sad" | "neutral";

export interface AudioFeatures {
    rms: number;
    zeroCrossingRate: number;
    meanAbsDiff: number;
    dynamicRange: number;
    durationSeconds: number;
}

export type EmotionDistribution = Record<EmotionLabel, number>;

export interface InferenceResult {
    mode: "onnx-wasm" | "heuristic";
    features: AudioFeatures;
    distribution: EmotionDistribution;
    topEmotion: EmotionLabel;
}
