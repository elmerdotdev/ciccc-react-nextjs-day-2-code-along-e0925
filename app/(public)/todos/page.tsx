import { Metadata } from 'next';
import TodoList from './_components/TodoList';

export const metadata: Metadata = {
  title: 'To Dos',
  description: 'This is the todos page.',
};

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
}

const Todos = async () => {
  const res = await fetch('http://localhost:3000/api/todos');
  const data = await res.json();
  const todos: Todo[] = data.todos;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">To Dos</h1>
      <TodoList todoItems={todos} />
    </div>
  );
};

export default Todos;
