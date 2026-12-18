export const studies = [
  {
    id: 'rotation',
    label: 'Study 01',
    title: 'Rotated arrows',
    description: 'Compare how one solid arrow changes when it turns around two axes.',
    tags: ['Perspective studies', 'Spatial reasoning'],
    route: '/rotated-arrows',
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
    caption: 'The same circle, rotated and shifted',
    observation: 'Compare the ellipse as you change the circle’s rotation and horizontal position.',
  },
] as const;
