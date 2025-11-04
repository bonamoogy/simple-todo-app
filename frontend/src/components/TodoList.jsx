import TodoItem from './TodoItem';

function TodoList({ todos, loading, onEdit, onTodoChange }) {
  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Daftar Todo ({todos.length})</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : todos.length === 0 ? (
          <p className="text-center text-muted mb-0">
            Belum ada todo. Tambahkan todo pertama Anda!
          </p>
        ) : (
          <div className="list-group">
            {todos.map(todo => (
              <TodoItem 
                key={todo.id}
                todo={todo}
                onEdit={onEdit}
                onTodoChange={onTodoChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoList;
