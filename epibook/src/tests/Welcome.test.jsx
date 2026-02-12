import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Epinav from "../components/Navbarm";

describe("Epinav", () => {
  it("e montanto correttamente", () => {
    render(<Epinav />);
    const welcomeElement = screen.getByText(/Home/i);
    expect(welcomeElement).toBeInTheDocument();
  });
});
