import { useState } from 'react';

// Keep at least one of the solid arrow and its construction box visible.
export function useArrowVisibility() {
  const [visibility, setVisibility] = useState({ showArrow: true, construction: false });

  function toggleArrow() {
    setVisibility(current => ({ showArrow: !current.showArrow, construction: true }));
  }

  function toggleConstruction() {
    setVisibility(current => ({
      showArrow: current.construction ? true : current.showArrow,
      construction: !current.construction,
    }));
  }

  function revealArrow() {
    setVisibility(current => ({ ...current, showArrow: true }));
  }

  return { ...visibility, toggleArrow, toggleConstruction, revealArrow };
}
