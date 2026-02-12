import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CommentArea from "../components/CommentArea";

describe("comment area", () => {
  it("e montanto correttamente", () => {
    render(<CommentArea />);
    const CommentElement = screen.getByText(/Commenti/i);
    expect(CommentElement).toBeInTheDocument();
  });
});
