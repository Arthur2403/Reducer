import { useReducer, useState } from "react";
import todoReducer from "./TodoReducer";

const initialState = [];

function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState("");
  const [editValues, setEditValues] = useState({});

  const addTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: "addTodo", payload: inputValue });
      setInputValue("");
    }
  };

  const handleEditChange = (id, value) => {
    setEditValues({
      ...editValues,
      [id]: value
    });
  };

  const saveEdit = (id) => {
    if (editValues[id]?.trim()) {
      dispatch({
        type: "editTodo",
        payload: { id, text: editValues[id] }
      });
    }
  };

  return (
    <div>
      <h1>Список завдань</h1>

      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button onClick={addTodo}>Додати завдання</button>

      <button onClick={() => dispatch({ type: "clearCompleted" })}>
        Очистити виконані
      </button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.text}
            </span>

            <button
              onClick={() =>
                dispatch({ type: "toggleTodo", payload: todo.id })
              }
            >
              {todo.completed ? "Скасувати" : "Виконати"}
            </button>

            <button
              onClick={() =>
                dispatch({ type: "deleteTodo", payload: todo.id })
              }
            >
              Видалити
            </button>

            <div>
              <input
                type="text"
                placeholder="Нове значення..."
                value={editValues[todo.id] || ""}
                onChange={(e) =>
                  handleEditChange(todo.id, e.target.value)
                }
              />

              <button onClick={() => saveEdit(todo.id)}>
                Зберегти
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;