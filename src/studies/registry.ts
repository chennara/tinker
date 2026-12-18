import type { ComponentType } from 'react';
import { RotatedArrowsStudy } from './rotated-arrows/RotatedArrowsStudy';
import { RotatedArrowsPreview } from './rotated-arrows/RotatedArrowsPreview';
import { EllipsesInPerspectiveStudy } from './ellipses-in-perspective/EllipsesInPerspectiveStudy';
import { EllipsesPreview } from './ellipses-in-perspective/EllipsesPreview';
import { EllipsesAndCrossContoursStudy } from './ellipses-and-cross-contours/EllipsesAndCrossContoursStudy';
import { ContourPreview } from './ellipses-and-cross-contours/ContourDiagram';

export interface StudyDefinition {
  id: string;
  label: string;
  title: string;
  description: string;
  tags: readonly string[];
  route: string;
  aliases: readonly string[];
  caption: string;
  observation: string;
  Page: ComponentType;
  Preview: ComponentType;
}

export const studies = [
  {
    id: 'rotation',
    label: 'Study 01',
    title: 'Rotated arrows',
    description: 'Compare how one solid arrow changes when it turns around two axes.',
    tags: ['Perspective studies', 'Spatial reasoning'],
    route: '/rotated-arrows',
    aliases: ['/rotation'],
    Page: RotatedArrowsStudy,
    Preview: RotatedArrowsPreview,
    caption: 'One arrow in three views',
    observation: 'Turn the form, follow its faces and use its box to understand what you see.',
  },
  {
    id: 'ellipses',
    label: 'Study 02',
    title: 'Ellipses in perspective',
    description: 'Rotate a circle and move it side to side to explore how perspective changes its ellipse.',
    tags: ['Perspective studies', 'Drawing'],
    route: '/ellipses-in-perspective',
    aliases: ['/circles-in-perspective'],
    Page: EllipsesInPerspectiveStudy,
    Preview: EllipsesPreview,
    caption: 'The same circle, rotated and shifted',
    observation: 'Compare the ellipse as you change the circle’s rotation and horizontal position.',
  },
  {
    id: 'contours',
    label: 'Study 03',
    title: 'Ellipses and cross-contours',
    description: 'Compare a cylinder’s curves above and below eye level.',
    tags: ['Perspective studies', 'Drawing'],
    route: '/ellipses-and-cross-contours',
    aliases: [],
    Page: EllipsesAndCrossContoursStudy,
    Preview: ContourPreview,
    caption: 'Curves above and below eye level',
    observation: 'The curves on the near side of the cylinder bend upward above eye level and downward below it.',
  },
] as const satisfies readonly StudyDefinition[];
