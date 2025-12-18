import React from 'react';
import type { FilterType } from './App';

interface FiltersProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  count: number;
}

export default function Filters({ current, onChange, count }: FiltersProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex items-center justify-between px-1">
      <div className="flex gap-1 bg-white/[0.03] p-1 rounded-lg border border-white/5">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-300 ${
              current === f.value
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-white/40 hover:text-white/70 hover:bg-white/5'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      
      <span className="text-xs text-white/30 font-medium">
        {count} {count === 1 ? 'task' : 'tasks'} remaining
      </span>
    </div>
  );
}