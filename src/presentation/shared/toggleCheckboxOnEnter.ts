export function toggleCheckboxOnEnter(
  event: Pick<KeyboardEvent, "key" | "repeat" | "preventDefault"> & {
    currentTarget: Pick<HTMLInputElement, "click">;
  },
): void {
  if (event.key !== "Enter") return;
  event.preventDefault();
  // Space uses native activation. Route Enter through the same change
  // handler as a click, once per press.
  if (!event.repeat) event.currentTarget.click();
}
