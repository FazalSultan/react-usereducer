import React, { useState } from "react";
type isTask = {
  id: number;
  text: string;
};

const TodoList = () => {
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [tasks, setTasks] = useState<isTask[]>([]);

interface HandleSubmitEvent extends React.FormEvent<HTMLFormElement> {}

const handleSubmit = (event: HandleSubmitEvent): void => {
    event.preventDefault();

    if (!input.trim()) {
        return;
    }

    if (editIndex !== null) {
        const updatedTasks: isTask[] = [...tasks];
        updatedTasks[editIndex] = { id: tasks[editIndex].id, text: input.trim() };
        setTasks(updatedTasks);
        setEditIndex(null);
    } else {
        setTasks((prev: isTask[]) => [...prev, { id: Date.now(), text: input.trim() }]);
    }

    setInput("");
};

interface HandleDeleteFunction {
    (index: number): void;
}

const handleDelete: HandleDeleteFunction = (index: number) => {
    setTasks((prev) => prev.filter((_: isTask, i: number) => i !== index));
};

const handleEdit: (index: number) => void = (index: number) => {
    setInput(tasks[index].text);
    setEditIndex(index);
};
  return (
    <div className="main-container">
      <form className="form-content" onSubmit={handleSubmit}>
        <input
          type="text"
          name="items-name"
          id="items-name"
          value={input}
          placeholder="Read a Paragraph daily ..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">
          {editIndex !== null ? "Save item" : "Add item"}
        </button>
      </form>

      {tasks.length > 0 ? (
        <table style={{ marginTop: "25px" }}>
          <thead>
            <tr>
              <th>#S.No</th>
              <th>Task</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((todo, i) => (
              <tr key={todo.id}>
                <td>{i < 9 ? (i + 1).toString().padStart(2, "0") : i + 1}</td>
                <td>{todo.text}</td>
                <td>
                  <div className="action-container">
                    <button type="button" onClick={() => handleEdit(i)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(i)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ marginTop: "25px" }}>Please add some Task 📝😁</p>
      )}
    </div>
  );
};

export default TodoList;
