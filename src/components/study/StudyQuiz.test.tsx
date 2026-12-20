// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { StudyQuiz } from './StudyQuiz';

test('quiz locks answers, explains mistakes, scores once, and resets on retry with keyboard focus', async () => {
  const user = userEvent.setup();
  render(<StudyQuiz questions={[
    { prompt: 'Where do the axes meet?', answers: ['At a corner', 'At the center'], correctAnswer: 1, explanation: 'Both axes pass through the center.' },
    { prompt: 'How many tangent points?', answers: ['Four', 'Two'], correctAnswer: 0, explanation: 'One on each side.' },
  ]} />);

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'At a corner' }));
  await user.keyboard('{Enter}');
  expect(screen.getByText(/Take another look.*Both axes pass through the center/)).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Next question' }));
  expect((screen.getByRole('button', { name: 'At the center' }) as HTMLButtonElement).disabled).toBe(true);
  await user.click(screen.getByRole('button', { name: 'At the center' }));
  await user.click(screen.getByRole('button', { name: 'Next question' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Four' }));
  await user.keyboard('{Enter}');
  await user.click(screen.getByRole('button', { name: 'See results' }));
  expect(screen.getByText('Practice complete · 1 of 2 correct')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Practice again' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'At a corner' }));
  await user.click(screen.getByRole('button', { name: 'At a corner' }));
  await user.click(screen.getByRole('button', { name: 'Next question' }));
  await user.click(screen.getByRole('button', { name: 'Two' }));
  await user.click(screen.getByRole('button', { name: 'See results' }));
  expect(screen.getByText('Practice complete · 0 of 2 correct')).toBeTruthy();
});
