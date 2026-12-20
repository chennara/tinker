// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test } from 'vitest';
import { EllipsesInPerspectiveStudy } from './ellipses-in-perspective/EllipsesInPerspectiveStudy';
import { EllipsesAndCrossContoursStudy } from './ellipses-and-cross-contours/EllipsesAndCrossContoursStudy';
import { RotatedArrowsStudy } from './rotated-arrows/RotatedArrowsStudy';

describe('guided studies', () => {
  test('ellipse observations introduce controls progressively and restore a useful starting view', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><EllipsesInPerspectiveStudy /></MemoryRouter>);
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }));
    const rotation = screen.getByRole('slider', { name: 'Rotate the circle' });
    const diagram = within(screen.getByRole('region', { name: 'Turn a circle' })).getByRole('img');
    const originalDrawing = diagram.innerHTML;
    expect(screen.getAllByRole('slider')).toHaveLength(1);
    expect(diagram.querySelector('polygon, circle')).toBeNull();
    expect(screen.queryByRole('button', { name: /construction|centers|axes/ })).toBeNull();
    fireEvent.change(rotation, { target: { value: '45' } });
    expect(rotation.getAttribute('aria-valuetext')).toBe('45°');
    expect(diagram.innerHTML).not.toBe(originalDrawing);
    await user.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(diagram.innerHTML).toBe(originalDrawing);

    await user.click(screen.getByRole('button', { name: 'Next observation →' }));
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Compare the two centers' }));
    expect(rotation.getAttribute('aria-valuetext')).toBe('0°');
    expect(screen.getAllByRole('slider')).toHaveLength(2);
    expect(screen.getByRole('slider', { name: 'Rotate around X' })).toBe(rotation);
    const rotationY = screen.getByRole('slider', { name: 'Rotate around Y' });
    expect(rotationY.getAttribute('aria-valuetext')).toBe('0°');
    expect(screen.queryByRole('slider', { name: 'Move left or right' })).toBeNull();
    expect(screen.queryByRole('button', { name: /axes/ })).toBeNull();
    const markers = diagram.querySelectorAll('circle');
    expect(markers).toHaveLength(2);
    expect(markers[0].getAttribute('cx')).toBe(markers[1].getAttribute('cx'));
    expect(markers[0].getAttribute('cy')).toBe(markers[1].getAttribute('cy'));
    fireEvent.change(rotation, { target: { value: '55' } });
    expect(markers[0].getAttribute('cy')).not.toBe(markers[1].getAttribute('cy'));
    fireEvent.change(rotation, { target: { value: '0' } });
    expect(markers[0].getAttribute('cx')).toBe(markers[1].getAttribute('cx'));
    expect(markers[0].getAttribute('cy')).toBe(markers[1].getAttribute('cy'));
    fireEvent.change(rotationY, { target: { value: '45' } });
    expect(rotationY.getAttribute('aria-valuetext')).toBe('45°');
    expect(markers[0].getAttribute('cx')).not.toBe(markers[1].getAttribute('cx'));
    expect(markers[0].getAttribute('cy')).toBe(markers[1].getAttribute('cy'));
    await user.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(rotation.getAttribute('aria-valuetext')).toBe('0°');
    expect(rotationY.getAttribute('aria-valuetext')).toBe('0°');
    await user.click(screen.getByRole('button', { name: 'Hide construction' }));
    await user.click(screen.getByRole('button', { name: 'Hide centers' }));
    expect(diagram.querySelector('polygon')).toBeNull();
    expect(diagram.querySelector('circle')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Next observation →' }));
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Move the circle across' }));
    expect(screen.queryByRole('button', { name: 'Next observation →' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Hide construction', pressed: true })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Hide centers', pressed: true })).toBeTruthy();
    expect(screen.getByRole('slider', { name: 'Rotate around X' }).getAttribute('aria-valuetext')).toBe('0°');
    expect(screen.getByRole('slider', { name: 'Rotate around Y' }).getAttribute('aria-valuetext')).toBe('45°');
    const position = screen.getByRole('slider', { name: 'Move left or right' });
    expect(position.getAttribute('aria-valuetext')).toBe('-1.2 units');
    fireEvent.change(position, { target: { value: '-7' } });
    expect(position.getAttribute('aria-valuetext')).toBe('-0.7 units');
    await user.click(screen.getByRole('button', { name: 'Show ellipse axes' }));
    expect(screen.getByText(/is the longest diameter/)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(position.getAttribute('aria-valuetext')).toBe('-1.2 units');
    expect(screen.getByRole('slider', { name: 'Rotate around Y' }).getAttribute('aria-valuetext')).toBe('45°');
    expect(screen.getByRole('button', { name: 'Show ellipse axes', pressed: false })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.queryByRole('slider', { name: 'Move left or right' })).toBeNull();
    expect(screen.getByRole('slider', { name: 'Rotate around X' }).getAttribute('aria-valuetext')).toBe('0°');
    expect(screen.getByRole('slider', { name: 'Rotate around Y' }).getAttribute('aria-valuetext')).toBe('0°');
    expect(screen.getByRole('button', { name: 'Hide construction', pressed: true })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Hide centers', pressed: true })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(diagram.innerHTML).toBe(originalDrawing);
    expect((screen.getByRole('button', { name: 'Back' }) as HTMLButtonElement).disabled).toBe(true);
  });

  test('contour observations keep separate construction choices and reset all controls', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><EllipsesAndCrossContoursStudy /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Hide cylinder direction' }));
    await user.click(screen.getByRole('button', { name: 'Hide far arcs' }));
    expect(screen.queryByRole('button', { name: 'Reset view' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Next observation →' }));
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Read the curves inside the box' }));
    await user.click(screen.getByRole('button', { name: 'Hide construction box' }));
    await user.click(screen.getByRole('button', { name: 'Next observation →' }));
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Look along the cylinder' }));
    expect((screen.getByRole('button', { name: 'Next observation →' }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByRole('button', { name: /far arcs/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Hide construction box', pressed: true })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('button', { name: 'Show construction box', pressed: false })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Next observation →' }));
    fireEvent.change(screen.getByRole('slider', { name: 'Rotate the cylinder' }), { target: { value: '65' } });
    await user.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(screen.getByRole('slider', { name: 'Rotate the cylinder' }).getAttribute('aria-valuetext')).toBe('30°');
    expect(screen.getByRole('button', { name: 'Hide cylinder direction', pressed: true })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('button', { name: 'Hide construction box', pressed: true })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Hide far arcs', pressed: true })).toBeTruthy();
  });
});

describe('arrow visibility', () => {
  test.each(['Observe the same arrow turning', 'Explore a rotation'])(
    '%s always displays the arrow or its box, independently of the other view', async name => {
      const user = userEvent.setup();
      render(<MemoryRouter><RotatedArrowsStudy /></MemoryRouter>);
      const active = within(screen.getByRole('region', { name }));
      const other = within(screen.getByRole('region', { name: name === 'Explore a rotation' ? 'Observe the same arrow turning' : 'Explore a rotation' }));
      await user.click(active.getByRole('button', { name: 'Hide the arrow' }));
      expect(active.getByRole('button', { name: 'Show the arrow', pressed: false })).toBeTruthy();
      expect(active.getByRole('button', { name: 'Hide construction', pressed: true })).toBeTruthy();
      expect(active.getByRole('img').getAttribute('aria-label')).toMatch(/arrow is hidden|arrows are hidden/);
      expect(other.getByRole('button', { name: 'Hide the arrow', pressed: true })).toBeTruthy();
      expect(other.getByRole('button', { name: 'Show construction', pressed: false })).toBeTruthy();
      await user.click(active.getByRole('button', { name: 'Hide construction' }));
      expect(active.getByRole('button', { name: 'Hide the arrow', pressed: true })).toBeTruthy();
      expect(active.getByRole('button', { name: 'Show construction', pressed: false })).toBeTruthy();
    },
  );

  test('highlighting reveals a hidden arrow and resetting angles preserves its layers', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><RotatedArrowsStudy /></MemoryRouter>);
    const playground = within(screen.getByRole('region', { name: 'Explore a rotation' }));
    await user.click(playground.getByRole('button', { name: 'Hide the arrow' }));
    await user.click(playground.getByRole('button', { name: 'arrow-shaped face' }));
    expect(playground.getByRole('button', { name: 'Hide the arrow', pressed: true })).toBeTruthy();
    expect(playground.getByRole('button', { name: 'arrow-shaped face', pressed: true })).toBeTruthy();
    fireEvent.change(playground.getByRole('slider', { name: 'Rotate around X' }), { target: { value: '35' } });
    await user.click(playground.getByRole('button', { name: 'Back to original' }));
    expect(playground.getByRole('slider', { name: 'Rotate around X' }).getAttribute('aria-valuetext')).toBe('0°');
    expect(playground.getByRole('button', { name: 'Hide construction', pressed: true })).toBeTruthy();
  });
});
