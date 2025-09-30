"use client";
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' };

export function Button({ className, variant = 'primary', ...props }: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-black text-white hover:bg-gray-800'
      : 'border border-gray-300 hover:bg-gray-50';
  return <button className={clsx('px-4 py-2 rounded text-sm', styles, className)} {...props} />;
}


