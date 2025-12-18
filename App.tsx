import React, { useState, useEffect } from 'react';
import { CheckCircle2, ListTodo, Sparkles } from 'lucide-react';
import AddTodo from './AddTodo';
import TodoItem from './TodoItem';
import Filters from './Filters';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export type FilterType = 'all' | 'active' | 'completed';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Design the new dashboard', completed: true },
    { id: '2', text: 'Review pull requests', completed: false },
    { id: '3', text: 'Deploy to production', completed: false },
  ]);
  const [filter, setFilter] = useState<FilterType>('all');

  const activeCount = todos.filter(t => !t.completed).length;

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const addTodo = (text: string) => {
    setTodos([{ id: crypto.randomUUID(), text, completed: false }, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles size={12} className="text-blue-400" />
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-semibold">Productivity Focused</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Focus.</h1>
          <p className="text-white/40">What do you need to get done today?</p>
        </div>

        {/* Main Card */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
          <div className="p-6 space-y-6">
            <AddTodo onAdd={addTodo} />
            
            <Filters 
              current={filter} 
              onChange={setFilter} 
              count={activeCount} 
            />

            <div className="space-y-1">
              {filteredTodos.length === 0 ? (
                <div className="text-center py-12 text-white/20">
                  <ListTodo size={48} className="mx-auto mb-3 opacity-20" />
                  <p className="text-sm font-medium">No tasks found</p>
                </div>
              ) : (
                filteredTodos.map(todo => (
                  <TodoItem 
                    key={todo.id} 
                    todo={todo} 
                    onToggle={toggleTodo} 
                    onDelete={deleteTodo} 
                  />
                ))
              )}
            </div>
          </div>
          
          {/* Footer Actions */}
          {todos.some(t => t.completed) && (
            <div className="bg-white/[0.02] border-t border-white/5 p-2 flex justify-center">
              <button 
                onClick={clearCompleted}
                className="text-xs text-white/30 hover:text-white/60 transition-colors px-4 py-2"
              >
                Clear Completed
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
           <p className="text-xs text-white/20 font-medium tracking-wide">DESIGNED FOR FOCUS</p>
        </div>
      </div>
    </div>
  );
}