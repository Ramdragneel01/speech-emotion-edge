import { AudioFeatures } from "../types";

function safeDivide(n: number, d: number): number {
    return d === 0 ? 0 : n / d;
}

export function extractAudioFeatures(samples: Float32Array, sampleRate: number): AudioFeatures {
    if (!samples.length || sampleRate <= 0) {
        return {
            rms: 0,
            zeroCrossingRate: 0,
            meanAbsDiff: 0,
            dynamicRange: 0,
            durationSeconds: 0
        };
    }

    let sumSq = 0;
    let zeroCrossings = 0;
    let absDiff = 0;
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < samples.length; i += 1) {
        const x = samples[i];
        sumSq += x * x;

        if (i > 0) {
            const prev = samples[i - 1];
            if ((prev >= 0 && x < 0) || (prev < 0 && x >= 0)) {
                zeroCrossings += 1;
            }
            absDiff += Math.abs(x - prev);
        }

        if (x < min) min = x;
        if (x > max) max = x;
    }

    return {
        rms: Math.sqrt(sumSq / samples.length),
        zeroCrossingRate: safeDivide(zeroCrossings, samples.length - 1),
        meanAbsDiff: safeDivide(absDiff, samples.length - 1),
        dynamicRange: max - min,
        durationSeconds: samples.length / sampleRate
    };
}
