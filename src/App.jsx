import "./App.css";
import Navbar from "./components/navbar";
import { Route, Routes } from "react-router-dom";
import FormPage from "./components/form-page";
import TodoList from "./components/todo-list";
import TaskManager from "./components/task-manager";
import UseCallBack from "./components/use-callback";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/task-manager" element={<TaskManager />} />
        <Route path="/use-callback" element={<UseCallBack />} />
      </Routes>
    </>
  );
}

export default App;
