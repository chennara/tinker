import { useId } from 'react';
import styles from './RangeControl.module.css';

interface RangeControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue: (value: number) => string;
}

export function RangeControl({ label, value, min, max, step = 1, onChange, formatValue }: RangeControlProps) {
  const id = useId();
  const formattedValue = formatValue(value);

  return <div className={styles.control}>
    <label htmlFor={id}>{label}</label>
    <output htmlFor={id}>{formattedValue}</output>
    <input id={id} type="range" min={min} max={max} step={step} value={value}
      aria-valuetext={formattedValue} onChange={event => onChange(Number(event.currentTarget.value))} />
  </div>;
}

export const formatDegrees = (value: number) => `${value}°`;
