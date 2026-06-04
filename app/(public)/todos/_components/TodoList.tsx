'use client';

import { useState } from 'react';
import { Todo } from '../page';
import Link from 'next/link';

type Props = {
  todoItems: Todo[];
};

const TodoList = ({ todoItems }: Props) => {
  const [todos, setTodos] = useState<Todo[]>(todoItems);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((t) => (
        <li key={t.id} className="flex gap-3">
          <Link href={`/todos/${t.id}`} className="hover:underline">
            {t.todo}
          </Link>
          <button className="border p-1" onClick={() => handleToggle(t.id)}>
            {t.completed ? 'Mark Not Complete' : 'Mark Complete'}
          </button>
          <button className="border p-1" onClick={() => handleDelete(t.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
