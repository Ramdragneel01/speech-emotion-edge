import { AudioFeatures, EmotionDistribution, EmotionLabel } from "../types";

function normalize(raw: EmotionDistribution): EmotionDistribution {
    const floor = Object.fromEntries(
        Object.entries(raw).map(([k, v]) => [k, Math.max(0.01, v)])
    ) as EmotionDistribution;
    const sum = Object.values(floor).reduce((a, b) => a + b, 0);
    return Object.fromEntries(Object.entries(floor).map(([k, v]) => [k, v / sum])) as EmotionDistribution;
}

export function classifyEmotionHeuristic(features: AudioFeatures): EmotionDistribution {
    const { rms, zeroCrossingRate, meanAbsDiff, dynamicRange } = features;

    const angryBoost = rms * 1.8 + meanAbsDiff * 2.1 + dynamicRange * 0.9;
    const happyBoost = zeroCrossingRate * 1.6 + meanAbsDiff * 1.2 + rms * 0.4;
    const calmBoost = (1 - Math.min(1, rms * 2)) * 1.4 + (1 - Math.min(1, meanAbsDiff * 4)) * 1.2;
    const sadBoost = (1 - Math.min(1, zeroCrossingRate * 8)) * 1.1 + (1 - Math.min(1, dynamicRange * 2)) * 1.0;

    const raw: EmotionDistribution = {
        calm: 0.28 + calmBoost,
        happy: 0.2 + happyBoost,
        angry: 0.2 + angryBoost,
        sad: 0.2 + sadBoost,
        neutral: 0.32 + (1 - Math.min(1, Math.abs(rms - 0.18) * 6))
    };

    return normalize(raw);
}

export function topEmotion(distribution: EmotionDistribution): EmotionLabel {
    const entries = Object.entries(distribution) as Array<[EmotionLabel, number]>;
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
}
