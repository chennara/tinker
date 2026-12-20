// @vitest-environment jsdom
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { App } from './App';

test.each(['/ellipses-in-perspective', '/circles-in-perspective', '/rotation'])(
  'a direct visit to %s returns to the catalogue instead of leaving the app', async route => {
    window.history.replaceState({ idx: 0 }, '', route);
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: '← Back' }));
    expect(await screen.findByRole('heading', { name: 'Studies', level: 2 })).toBeTruthy();
    expect(window.location.pathname).toBe('/');
  },
);

test('catalogue and next-study links follow registry order and Back restores the previous route', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('link', { name: 'Rotated arrows' }));
  expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }));
  await user.click(await screen.findByRole('link', { name: 'Next study: Ellipses in perspective' }));
  expect(window.location.pathname).toBe('/ellipses-in-perspective');
  await user.click(screen.getByRole('button', { name: '← Back' }));
  await waitFor(() => expect(window.location.pathname).toBe('/rotated-arrows'));
  await user.click(await screen.findByRole('link', { name: 'Next study: Ellipses in perspective' }));
  await user.click(screen.getByRole('link', { name: 'Next study: Ellipses and cross-contours' }));
  expect(window.location.pathname).toBe('/ellipses-and-cross-contours');
  await user.click(screen.getByRole('link', { name: 'Back to studies' }));
  expect(window.location.pathname).toBe('/');
});
