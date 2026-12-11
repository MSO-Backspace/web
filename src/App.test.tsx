import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("рендерит скелет главной", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("home")).toBeInTheDocument();
  });

  it("рендерит скелет заявки", () => {
    render(
      <MemoryRouter initialEntries={["/join"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("join")).toBeInTheDocument();
  });
});
