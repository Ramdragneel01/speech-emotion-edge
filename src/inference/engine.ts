import { EmotionDistribution, InferenceResult } from "../types";
import { extractAudioFeatures } from "./audioFeatures";
import { classifyEmotionHeuristic, topEmotion } from "./heuristicSer";
import { tryCreateOnnxModel } from "./onnxSer";

function normalizeDistribution(dist: EmotionDistribution): EmotionDistribution {
    const floor = Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, Math.max(0, v)])) as EmotionDistribution;
    const sum = Object.values(floor).reduce((a, b) => a + b, 0) || 1;
    return Object.fromEntries(Object.entries(floor).map(([k, v]) => [k, v / sum])) as EmotionDistribution;
}

export async function runSerInference(audioBuffer: AudioBuffer, modelUrl?: string): Promise<InferenceResult> {
    const channel = audioBuffer.getChannelData(0);
    const features = extractAudioFeatures(channel, audioBuffer.sampleRate);

    const onnxModel = await tryCreateOnnxModel(modelUrl);
    if (onnxModel) {
        const distribution = normalizeDistribution(await onnxModel.infer(features));
        return {
            mode: "onnx-wasm",
            features,
            distribution,
            topEmotion: topEmotion(distribution)
        };
    }

    const heuristic = classifyEmotionHeuristic(features);
    return {
        mode: "heuristic",
        features,
        distribution: heuristic,
        topEmotion: topEmotion(heuristic)
    };
}
