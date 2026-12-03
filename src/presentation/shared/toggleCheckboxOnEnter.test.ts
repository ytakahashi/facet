import { describe, expect, it, vi } from "vite-plus/test";
import { toggleCheckboxOnEnter } from "./toggleCheckboxOnEnter.ts";

function keyDown(key: string, repeat = false) {
  const preventDefault = vi.fn();
  const click = vi.fn();
  toggleCheckboxOnEnter({
    key,
    repeat,
    preventDefault,
    currentTarget: { click },
  });
  return { preventDefault, click };
}

describe("toggleCheckboxOnEnter", () => {
  it("activates the checkbox on Enter keydown", () => {
    const { preventDefault, click } = keyDown("Enter");
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
  });

  it("suppresses the default action without toggling on repeated Enter", () => {
    const { preventDefault, click } = keyDown("Enter", true);
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(click).not.toHaveBeenCalled();
  });

  it.each([" ", "Tab", "Escape"])(
    "leaves %j to its existing behavior",
    (key) => {
      const { preventDefault, click } = keyDown(key);
      expect(preventDefault).not.toHaveBeenCalled();
      expect(click).not.toHaveBeenCalled();
    },
  );
});
