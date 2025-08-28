import { useReducer } from 'react'

type job = {
    id: number,
    name: string,
    completed: boolean
}
export default function Todo() {

    const initialJob = {
        job: [
            {
                id: 1,
                name: "hoc react hook",
                completed: true
            },
            {
                id: 2,
                name: "hoc python",
                completed: false
            }
        ]
    }

    const todoReducer = (state: any, action: any) => {
        console.log(action);
        switch (action.type) {
            case "ADD":
                return { job: [...state.job, action.payload] }
            case "DELETE":
                
                break;
            default:
                return state
        }

        return state
    };

    const [state, dispatch] = useReducer(todoReducer, initialJob);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        state.taskName = e.target.value;

    }
    const addTodo = () => {
        let newJob = {
            id: state.job.length + 1,
            name: state.taskName,
            completed: false
        }
        dispatch({ type: "ADD", payload: newJob })
    }

    const deleteTodo=()=>{
        dispatch({type:"DELETE",payload:"xoa"})
    }
    return (
        <div>
            <h1>ung dung Todo</h1>
            <input type="text" placeholder="nhap ten cong viec" onChange={handleChange} />
            <button onClick={addTodo}>them cong viec</button>
            <h2 onClick={deleteTodo}>danh sach cong viec</h2>
            {state.job.map((item: job, index: number) => {
                return (
                    <li>
                        {item.name}
                        <button >xoa</button>
                        <button>sua</button>
                    </li>
                );
            })}
        </div>
    )
}
