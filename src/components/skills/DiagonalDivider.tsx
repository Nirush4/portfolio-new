import { type JSX } from 'react';

interface DiagonalDividerProps {
  direction: 'top' | 'bottom';
}

export function DiagonalDivider({
  direction,
}: DiagonalDividerProps): JSX.Element {
  const isTop = direction === 'top';

  return (
    <div
      className={`w-full h-12 md:h-20 bg-[#F4F5F7] ${
        isTop ? '-mb-1' : '-mt-1'
      } relative z-10`}
      style={{
        clipPath: isTop
          ? 'polygon(0 0, 100% 0, 100% 100%, 0 0%)'
          : 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)',
      }}
      aria-hidden='true'
    />
  );
}
