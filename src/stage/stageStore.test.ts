import { afterEach, describe, expect, it, vi } from "vitest";
import { getStage, getStopIndex, setStage, subscribeStop } from "./stageStore";

describe("stageStore", () => {
  afterEach(() => setStage(2));

  it("writes the clamped stage to the --stage CSS variable", () => {
    setStage(1.25);
    expect(getStage()).toBe(1.25);
    expect(document.documentElement.style.getPropertyValue("--stage")).toBe("1.2500");

    setStage(7);
    expect(getStage()).toBe(2);
  });

  it("exposes the current stop on <html> for CSS", () => {
    setStage(0.2);
    expect(document.documentElement.dataset.stop).toBe("0");
    setStage(1.1);
    expect(document.documentElement.dataset.stop).toBe("1");
  });

  it("notifies listeners only when the stop changes", () => {
    setStage(2);
    const listener = vi.fn();
    const unsubscribe = subscribeStop(listener);

    setStage(1.8);
    expect(listener).not.toHaveBeenCalled();

    setStage(1.2);
    expect(listener).toHaveBeenCalledWith(1);
    expect(getStopIndex()).toBe(1);

    unsubscribe();
    setStage(0);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

describe("stage scopes", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    setStage(2);
  });

  it("writes the stage on the registered scopes instead of <html>", async () => {
    const { initStageScopes } = await import("./stageStore");
    document.body.innerHTML =
      "<header data-stage-scope></header><footer data-stage-scope></footer>";
    const [header, footer] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-stage-scope]"),
    );
    document.documentElement.style.removeProperty("--stage");

    const stop = initStageScopes();
    // Nothing is written until the stage is set: scopes keep the stylesheet's value.
    expect(header.style.getPropertyValue("--stage")).toBe("");

    setStage(0.5);
    expect(header.style.getPropertyValue("--stage")).toBe("0.5000");
    expect(footer.style.getPropertyValue("--stage")).toBe("0.5000");
    expect(document.documentElement.style.getPropertyValue("--stage")).toBe("");
    expect(document.documentElement.dataset.stop).toBe("1");

    setStage(1.75);
    expect(header.style.getPropertyValue("--stage")).toBe("1.7500");

    stop();
    expect(header.style.getPropertyValue("--stage")).toBe("");
    expect(document.documentElement.style.getPropertyValue("--stage")).toBe("1.7500");
  });

  it("does nothing when the page has no scope", async () => {
    const { initStageScopes } = await import("./stageStore");
    const stop = initStageScopes();
    setStage(1);
    expect(document.documentElement.style.getPropertyValue("--stage")).toBe("1.0000");
    stop();
  });
});
