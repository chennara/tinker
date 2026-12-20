// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle';

function mockSystemTheme(dark: boolean) {
  const changes = new EventTarget();
  const query = {
    matches: dark,
    addEventListener: changes.addEventListener.bind(changes),
    removeEventListener: changes.removeEventListener.bind(changes),
  };
  vi.stubGlobal('matchMedia', vi.fn(() => query));
  return (next: boolean) => {
    query.matches = next;
    act(() => changes.dispatchEvent(new Event('change')));
  };
}

test('follows the system until a choice is saved, and restores that choice on remount', async () => {
  const changeSystem = mockSystemTheme(true);
  const user = userEvent.setup();
  const first = render(<ThemeToggle />);
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(document.documentElement.dataset.themeTransition).toBeUndefined();
  changeSystem(false);
  expect(document.documentElement.dataset.theme).toBe('light');
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(localStorage.getItem('tinker-theme')).toBe('dark');
  changeSystem(false);
  expect(document.documentElement.dataset.theme).toBe('dark');
  first.unmount();
  render(<ThemeToggle />);
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeTruthy();
});

test('syncs another tab’s preference and resumes the system theme when it is cleared', () => {
  mockSystemTheme(false);
  render(<ThemeToggle />);
  localStorage.setItem('tinker-theme', 'dark');
  fireEvent(window, new StorageEvent('storage', { key: 'tinker-theme', newValue: 'dark' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  localStorage.clear();
  fireEvent(window, new StorageEvent('storage', { key: null }));
  expect(document.documentElement.dataset.theme).toBe('light');
});

test('cleans up the brief transition and still toggles when storage is unavailable', () => {
  mockSystemTheme(false);
  vi.useFakeTimers();
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Storage unavailable'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage unavailable'); });
  render(<ThemeToggle />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(document.documentElement.dataset.themeTransition).toBe('');
  act(() => vi.advanceTimersByTime(201));
  expect(document.documentElement.dataset.themeTransition).toBeUndefined();
});
