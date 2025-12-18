import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Plus size={18} className="text-white/30 group-focus-within:text-blue-400 transition-colors" />
      </div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="w-full bg-white/[0.03] text-white placeholder:text-white/20 text-sm font-medium py-4 pl-12 pr-4 rounded-2xl border border-white/5 outline-none focus:bg-white/[0.05] focus:border-white/10 transition-all duration-300"
      />
      <div className="absolute inset-y-0 right-2 flex items-center">
        <button 
          type="submit"
          disabled={!text.trim()}
          className="bg-white/10 hover:bg-white/20 disabled:opacity-0 disabled:scale-90 text-white rounded-xl p-2 transition-all duration-300"
        >
          <span className="sr-only">Add</span>
          <Plus size={14} />
        </button>
      </div>
    </form>
  );
}