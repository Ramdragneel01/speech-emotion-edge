import { describe, expect, it } from "vitest";

import { classifyEmotionHeuristic, topEmotion } from "../src/inference/heuristicSer";

describe("heuristic emotion classifier", () => {
    it("returns normalized probabilities", () => {
        const dist = classifyEmotionHeuristic({
            rms: 0.2,
            zeroCrossingRate: 0.12,
            meanAbsDiff: 0.09,
            dynamicRange: 0.7,
            durationSeconds: 2.8
        });

        const sum = Object.values(dist).reduce((a, b) => a + b, 0);
        expect(sum).toBeCloseTo(1, 6);
    });

    it("detects likely angry for high-energy signal", () => {
        const dist = classifyEmotionHeuristic({
            rms: 0.8,
            zeroCrossingRate: 0.18,
            meanAbsDiff: 0.3,
            dynamicRange: 1.6,
            durationSeconds: 1.2
        });

        expect(topEmotion(dist)).toBe("angry");
    });
});
