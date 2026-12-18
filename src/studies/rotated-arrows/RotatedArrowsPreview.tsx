import { Arrow } from './components/Arrow';

export function RotatedArrowsPreview() {
  return <>
    <Arrow x={0} y={0} label="Original form" construction />
    <Arrow x={45} y={0} label="A single turn" construction />
    <Arrow x={45} y={45} label="Combined turns" construction />
  </>;
}
