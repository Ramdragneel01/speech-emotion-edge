import { EmotionDistribution } from "../types";

const ORDER: Array<keyof EmotionDistribution> = ["calm", "happy", "angry", "sad", "neutral"];

const LABEL_STYLE: Record<keyof EmotionDistribution, string> = {
    calm: "#0284c7",
    happy: "#16a34a",
    angry: "#dc2626",
    sad: "#1d4ed8",
    neutral: "#64748b"
};

interface EmotionBarsProps {
    distribution: EmotionDistribution;
}

export function EmotionBars({ distribution }: EmotionBarsProps) {
    return (
        <div className="emotion-bars">
            {ORDER.map((label) => {
                const value = distribution[label] ?? 0;
                const pct = Math.round(value * 1000) / 10;

                return (
                    <div className="emotion-row" key={label}>
                        <div className="emotion-label" style={{ color: LABEL_STYLE[label] }}>
                            {label}
                        </div>
                        <div className="emotion-track">
                            <div className="emotion-fill" style={{ width: `${Math.max(2, pct)}%`, background: LABEL_STYLE[label] }} />
                        </div>
                        <div className="emotion-value">{pct}%</div>
                    </div>
                );
            })}
        </div>
    );
}
