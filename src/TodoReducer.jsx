export default function todoReducer(state, action) {
  switch (action.type) {
    case "addTodo":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false }
      ];

    case "deleteTodo":
      return state.filter(todo => todo.id !== action.payload);

    case "toggleTodo":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "editTodo":
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );

    case "clearCompleted":
      return state.filter(todo => !todo.completed);

    default:
      return state;
  }
}