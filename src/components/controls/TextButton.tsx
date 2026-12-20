import type { ComponentPropsWithRef } from 'react';
import styles from './TextButton.module.css';

export function TextButton({ className = '', type = 'button', ...props }: ComponentPropsWithRef<'button'>) {
  return <button type={type} className={`${styles.button} ${className}`} {...props} />;
}
