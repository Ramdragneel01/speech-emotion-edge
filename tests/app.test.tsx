import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "../src/App";

describe("App", () => {
    it("renders heading and action button", () => {
        render(<App />);
        expect(screen.getByRole("heading", { name: /speech emotion edge/i })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /analyze emotion/i })).toBeInTheDocument();
    });

    it("shows file input", () => {
        render(<App />);
        expect(screen.getByLabelText(/audio file/i)).toBeInTheDocument();
    });
});
