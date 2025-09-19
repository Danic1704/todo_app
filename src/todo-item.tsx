import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

type TodoProps = {
  todo: Todo;
  onDelete: () => void;
  isSelected?: boolean;
  onToggleSelect?: (id: number) => void;
};

const TodoItem = ({
  todo,
  onDelete,
  isSelected,
  onToggleSelect,
}: TodoProps) => {
  const badgeClass =
    todo.priority === "Urgente"
      ? "badge-error"
      : todo.priority === "Moyenne"
      ? "badge-warning"
      : "badge-success";

  return (
    <li className="p-3">
      {" "}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-xs"
            checked={isSelected}
            onChange={() => onToggleSelect && onToggleSelect(todo.id)}
          />
          <span className="text-md font-bold">
            <span>{todo.text}</span>
          </span>

          <span>
            <span className={`badge badge-sm badge-soft ${badgeClass}`}>
              {todo.priority}
            </span>
          </span>
        </div>

        <button className="btn btn-sm btn-error btn-soft" onClick={onDelete}>
          <Trash className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
