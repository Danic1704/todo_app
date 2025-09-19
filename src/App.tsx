import { useEffect, useState } from "react";
import TodoItem from "./todo-item";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("Moyenne");
    console.log(newTodos);
  }

  let filteredTodos: Todo[] = [];

  if (filter === "Tous") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter(
    (todo) => todo.priority === "Urgente"
  ).length;
  const mediumCount = todos.filter(
    (todo) => todo.priority === "Moyenne"
  ).length;
  const lowCount = todos.filter((todo) => todo.priority === "Basse").length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id != id);
    setTodos(newTodos);
  }

  const [selectedTodo, setSelectedTodo] = useState<Set<number>>(new Set());

  function toggleSelect(id: number) {
    const newSelected = new Set(selectedTodo);

    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }

    setSelectedTodo(newSelected);
  }

  function finishSelected() {
    const newTodos = todos.filter((todo) => {
      if (selectedTodo.has(todo.id)) {
        return false;
      } else {
        return true;
      }
    });

    setTodos(newTodos);
    setSelectedTodo(new Set());
  }
  return (
    <div className="flex justify-center">
      <div className="w-1/2 p-5 my-15 rounded-2xl bg-base-200 flex flex-col gap-4">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Ajouter une tâche..."
            className="input w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option disabled={true}>Sélectionner la priorité</option>
            <option>Urgente</option>
            <option>Moyenne</option>
            <option>Basse</option>
          </select>

          <button className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>

        <div className="space-y-2 flex-1 h-fit">
          <div className="flex flex-wrap gap-4">
            <button
              className={`btn btn-soft ${
                filter === "Tous" ? "btn btn-primary" : ""
              }`}
              onClick={() => setFilter("Tous")}
            >
              Tous ({totalCount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "Urgente" ? "btn btn-primary" : ""
              }`}
              onClick={() => setFilter("Urgente")}
            >
              Urgente ({urgentCount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "Moyenne" ? "btn btn-primary" : ""
              }`}
              onClick={() => setFilter("Moyenne")}
            >
              Moyenne ({mediumCount})
            </button>
            <button
              className={`btn btn-soft ${
                filter === "Basse" ? "btn btn-primary" : ""
              }`}
              onClick={() => setFilter("Basse")}
            >
              Basse ({lowCount})
            </button>

            <button
              className="btn btn-error btn-sm ml-auto"
              disabled={selectedTodo.size === 0}
              onClick={finishSelected}
            >
              Finir la sélection ({selectedTodo.size})
            </button>
          </div>
          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    onDelete={() => deleteTodo(todo.id)}
                    isSelected={selectedTodo.has(todo.id)}
                    onToggleSelect={() => toggleSelect(todo.id)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <Construction
                className="h-40 w-40 text-primary"
                strokeWidth={1}
              />
              <p className="text-sm">Aucune tâche disponible</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
