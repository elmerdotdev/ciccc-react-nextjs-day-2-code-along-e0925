type Props = {
  params: Promise<{ id: string }>;
};

const TodoDetail = async ({ params }: Props) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/todos/${id}`);
  const todoItem = await res.json();

  return (
    <div>
      <h1>
        {todoItem.id} - {todoItem.todo}
      </h1>
    </div>
  );
};

export default TodoDetail;
