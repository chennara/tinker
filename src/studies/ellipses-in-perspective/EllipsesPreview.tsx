import { EllipsePreview } from './EllipsePreview';

const views = [
  { rotationY: 25, position: -0.35 },
  { rotationY: 45, position: 0 },
  { rotationY: 65, position: 0.35 },
] as const;

export function EllipsesPreview() {
  return <>{views.map(view => <EllipsePreview key={`${view.rotationY}-${view.position}`} {...view} />)}</>;
}
