type Props = {
  params: Promise<{ id: string }>;
};

const TodoDetailModal = async ({ params }: Props) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/todos/${id}`);
  const todoItem = await res.json();

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-lg p-6">
        <h1>
          {todoItem.todo} - {todoItem.completed ? 'Completed' : 'Not Completed'}
        </h1>
        <a href={`/todos/${todoItem.id}`} className="underline text-blue-500">
          View Todo
        </a>{' '}
        <a href="/todos" className="underline text-red-500">
          Close
        </a>
      </div>
    </div>
  );
};

export default TodoDetailModal;
