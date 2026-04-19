import React, { useReducer, useState } from "react";

type initialStateType = {
  id: number;
  title: string;
  iscomplete: boolean;
};
const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "ADD_TASK":
      const payload = action.payload;
      return [
        ...state,
        {
          id: payload.id,
          title: payload.taskadd,
          iscomplete: false,
        },
      ];

    case "DELETE_TASK":
      return state.filter(
        (task: initialStateType) => task.id != action.payload.id,
      );
    case "TOGGLE_TASK":
      return state.map((task: initialStateType) =>
        task.id === action.payload.id
          ? { ...task, iscomplete: !task.iscomplete }
          : task,
      );
    case "EDIT_TASK":
      return state.map((val: initialStateType) =>
        val.id == action.payload.id
          ? { ...val, title: action.payload.title }
          : val,
      );
    default:
      return state;
  }
};

const initialState: initialStateType[] = [];
const TaskManager = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [taskadd, setTaskAdd] = useState("");
  const [editIndex, setEditIndex] = useState<string | number>("");
  const [editvalue, setEditvalue] = useState("");

  const completedCount = state.filter(
    (t: initialStateType) => t.iscomplete,
  ).length;

  return (
    <div style={{ textAlign: "center" }}>
      <form
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          padding: "30px",
        }}
      >
        <input
          type="text"
          name="task"
          id="task"
          placeholder="Learn React ..."
          value={taskadd}
          onChange={(e) => setTaskAdd(e.target.value)}
        />
        <button
          style={{ borderRadius: "8px", paddingInline: "20px" }}
          onClick={(e) => {
            e.preventDefault();
            dispatch({
              type: "ADD_TASK",
              payload: { id: Date.now(), taskadd },
            });
            setTaskAdd("");
          }}
        >
          Add Task
        </button>
      </form>
      <div
        style={{
          height: "100px",
          width: "100px",
          borderRadius: "50px",
          backgroundColor: "green",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "20px",
        }}
      >
        {`${completedCount} / ${state.length} `}
      </div>

      <div
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          padding: "30px",
        }}
      >
        <table
          style={{ marginTop: "25px", border: "2px solid black", width: "60%" }}
        >
          <thead>
            <tr>
              <th>#S.No</th>
              <th>Complete</th>
              <th>Task</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {state?.map((data: initialStateType, i: number) => (
              <tr key={data.id}>
                <td> {i < 9 ? (i + 1).toString().padStart(2, "0") : i}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={data.iscomplete}
                    onChange={() => {
                      dispatch({
                        type: "TOGGLE_TASK",
                        payload: { id: data.id },
                      });
                    }}
                  />
                </td>
                <td
                  style={{
                    textDecoration: `${data.iscomplete ? "line-through" : ""}`,
                  }}
                >
                  {data.id == editIndex ? (
                    <input
                      type="text"
                      value={editvalue}
                      onChange={(e) => setEditvalue(e.target.value)}
                    />
                  ) : (
                    data.title
                  )}
                </td>
                <td>
                  <div className="action-container">
                    <button
                      type="button"
                      onClick={() => {
                        if (editIndex === data.id) {
                          // ✅ SAVE
                          dispatch({
                            type: "EDIT_TASK",
                            payload: { id: data.id, title: editvalue },
                          });
                          setEditIndex(""); // exit edit mode
                          setEditvalue("");
                        } else {
                          // ✅ ENTER EDIT MODE
                          setEditIndex(data.id);
                          setEditvalue(data.title);
                        }
                      }}
                    >
                      {editIndex === data.id ? "Save" : "Edit"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: "DELETE_TASK",
                          payload: { id: data.id },
                        })
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskManager;
