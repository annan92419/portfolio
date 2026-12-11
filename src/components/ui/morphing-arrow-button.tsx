'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

type MorphingArrowButtonProps = {
  direction: 'left' | 'right';
  onClick?: () => void;
};

export function MorphingArrowButton({ direction, onClick }: MorphingArrowButtonProps) {
  const Icon = direction === 'left' ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-transparent text-muted transition-colors hover:border-accent hover:text-accent-hover cursor-pointer"
    >
      <Icon size={16} />
    </button>
  );
}
