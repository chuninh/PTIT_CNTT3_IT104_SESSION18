import { useReducer, useEffect } from "react";

type Job = {
  id: number;
  name: string;
  completed: boolean;
};

export default function Todo() {

  const initialJob = {
    jobs: [],
    taskName: "",
  };

  const todoReducer = (state: any, action: any) => {
    switch (action.type) {
      case "SET_TASKNAME":
        return { ...state, taskName: action.payload };

      case "ADD": {
        if (!state.taskName.trim()) return state;
        const newJob: Job = {
          id: Date.now(),
          name: state.taskName,
          completed: false,
        };
        const updatedJobs = [...state.jobs, newJob];
        localStorage.setItem("jobs", JSON.stringify(updatedJobs));
        return { ...state, jobs: updatedJobs, taskName: "" };
      }

      case "DELETE": {
        const updatedJobs = state.jobs.filter(
          (item: Job) => item.id !== action.payload
        );
        localStorage.setItem("jobs", JSON.stringify(updatedJobs));
        return { ...state, jobs: updatedJobs };
      }

      case "LOAD": {
        return { ...state, jobs: action.payload };
      }

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(todoReducer, initialJob);

  useEffect(() => {
    const data = localStorage.getItem("jobs");
    if (data) {
      dispatch({ type: "LOAD", payload: JSON.parse(data) });
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_TASKNAME", payload: e.target.value });
  };

  const addTodo = () => {
    dispatch({ type: "ADD" });
  };

  const deleteJob = (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (confirmDelete) {
      dispatch({ type: "DELETE", payload: id });
    }
  };

  return (
    <div>
      <h1>Ứng dụng Todo</h1>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={state.taskName}
        onChange={handleChange}
      />
      <button onClick={addTodo}>Thêm công việc</button>
      <h2>Danh sách công việc</h2>
      <ul>
        {state.jobs.map((item: Job) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => deleteJob(item.id)}>Xóa</button>
            
          </li>
        ))}
      </ul>
    </div>
  );
}
