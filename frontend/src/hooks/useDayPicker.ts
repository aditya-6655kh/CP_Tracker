import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";

/**
 * Makes a run of day cells usable by tap and keyboard: one Tab stop for the
 * whole group, arrow keys to move between days, Home/End for the ends.
 */
export function useDayPicker(dayCount: number, horizontalStep = 1) {
  const [selected, setSelected] = useState<number | null>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  // Until a day is chosen, Tab lands on the most recent one.
  const tabStop = selected ?? dayCount - 1;

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const targets: Record<string, number> = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      ArrowLeft: index - horizontalStep,
      ArrowRight: index + horizontalStep,
      Home: 0,
      End: dayCount - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    if (next < 0 || next >= dayCount) return;
    cells.current[next]?.focus();
  };

  const getCellProps = (index: number) => ({
    ref: (element: HTMLButtonElement | null) => {
      cells.current[index] = element;
    },
    type: "button" as const,
    tabIndex: index === tabStop ? 0 : -1,
    onFocus: () => setSelected(index),
    onClick: () => setSelected(index),
    onKeyDown: (event: KeyboardEvent) => onKeyDown(event, index),
  });

  return { selected, getCellProps };
}
