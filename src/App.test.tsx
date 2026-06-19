import { describe, expect, it } from "vitest";
import App from "./App";

describe("App Component", () => {
  it("should be defined", () => {
    expect(App).toBeDefined();
  });

  it("should be a function", () => {
    expect(typeof App).toBe("function");
  });

  it("should have a display name or be named App", () => {
    expect(App.name).toBe("App");
  });
});
