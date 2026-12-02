import { useReducer, useState } from 'react';

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

type TodoAction =
  | { type: 'add'; todo: Todo }
  | { type: 'toggle'; id: string }
  | { type: 'remove'; id: string };

function todoReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'add':
      return [action.todo, ...todos];
    case 'toggle':
      return todos.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo,
      );
    case 'remove':
      return todos.filter((todo) => todo.id !== action.id);
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [newTodo, setNewTodo] = useState('');

  function addTodo() {
    const title = newTodo.trim();
    if (!title) return;

    dispatch({
      type: 'add',
      todo: { id: `${Date.now()}-${Math.random()}`, title, completed: false },
    });
    setNewTodo('');
  }

  function toggleTodo(id: string) {
    dispatch({ type: 'toggle', id });
  }

  function removeTodo(id: string) {
    dispatch({ type: 'remove', id });
  }

  return { todos, newTodo, setNewTodo, addTodo, toggleTodo, removeTodo };
}
