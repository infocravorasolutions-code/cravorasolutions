import React from 'react';
import { TECH_MARKS } from './techMarks';

const ALIASES: Record<string, string> = {
  'React Native': 'React',
  iOS: 'Apple',
};

type TechIconProps = {
  name: string;
  className?: string;
};

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'h-6 w-6' }) => {
  const key = ALIASES[name] ?? name;

  if (key === 'AWS') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md bg-[#FF9900] text-[9px] font-black tracking-tight text-[#232F3E] ${className}`}
        aria-hidden
      >
        aws
      </span>
    );
  }

  const mark = TECH_MARKS[key];
  if (!mark) return null;

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill={`#${mark.hex}`} d={mark.path} />
    </svg>
  );
};
