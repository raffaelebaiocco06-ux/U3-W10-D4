import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import BookList from "../components/BookList";
import Libri from "../../fantasy.json";

describe("lista libri", () => {
  it("e montanto correttamente", () => {
    render(<BookList books={Libri} />);
    const Sbook = screen.getAllByTestId("single-book");
    expect(Sbook).toHaveLength(Libri.length);
  });
});
