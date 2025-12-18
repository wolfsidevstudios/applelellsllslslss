import React from 'react';
import { Check, Trash2, Circle } from 'lucide-react';
import type { Todo } from './App';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors duration-200">
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${
          todo.completed 
            ? 'bg-blue-500 border-blue-500 text-white' 
            : 'border-white/20 text-transparent hover:border-blue-400/50'
        }`}
      >
        <Check size={12} strokeWidth={3} />
      </button>
      
      <span 
        className={`flex-grow text-sm font-medium transition-all duration-300 ${
          todo.completed 
            ? 'text-white/20 line-through' 
            : 'text-white/80'
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 rounded-lg hover:bg-white/5"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}