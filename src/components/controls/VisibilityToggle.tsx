import { TextButton } from './TextButton';

interface VisibilityToggleProps {
  label: string;
  visible: boolean;
  onToggle: () => void;
}

export function VisibilityToggle({ label, visible, onToggle }: VisibilityToggleProps) {
  return <TextButton aria-pressed={visible} onClick={onToggle}>
    {visible ? 'Hide' : 'Show'} {label}
  </TextButton>;
}
