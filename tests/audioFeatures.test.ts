import { describe, expect, it } from "vitest";

import { extractAudioFeatures } from "../src/inference/audioFeatures";

describe("extractAudioFeatures", () => {
    it("returns zeros for empty input", () => {
        const features = extractAudioFeatures(new Float32Array([]), 16000);
        expect(features.rms).toBe(0);
        expect(features.durationSeconds).toBe(0);
    });

    it("computes non-zero values for dynamic signal", () => {
        const samples = new Float32Array([0, 0.25, -0.2, 0.22, -0.18, 0.15]);
        const features = extractAudioFeatures(samples, 16000);
        expect(features.rms).toBeGreaterThan(0);
        expect(features.zeroCrossingRate).toBeGreaterThan(0);
        expect(features.dynamicRange).toBeGreaterThan(0.4);
    });
});
