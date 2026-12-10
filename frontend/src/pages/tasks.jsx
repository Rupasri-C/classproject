import { useState, useEffect } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Tasks() {

    const [userdata, setUserdata] = useState([]);
    const [userId, setUserId] = useState("");
    const [description, setDescription] = useState("");
    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const navigate=useNavigate();
    
    useEffect(() => {
    const getUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/users/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success === true) {
                setUserdata(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    getUsers();
    getTasks();

}, []);

    
const createTask = async (e) => {
    e.preventDefault();

    try {
        const token = localStorage.getItem("token");

        const response = await API.post("/api/tasks/create", {
            user_id: userId,
            description: description
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        alert(response.data.message);

        setUserId("");
        setDescription("");

        await getTasks();

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};


    const getTasks = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await API.get("/api/tasks/getalltasks", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.data.success === true) {
            setTasks(response.data.data);
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};

    const deleteTask = async (task_id) => {
    try {
        const token = localStorage.getItem("token");

        const response = await API.delete(
            `/api/tasks/delete/${task_id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert(response.data.message);

        getTasks();

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};

    const updateTask = async (task_id) => {
    try {
        const token = localStorage.getItem("token");

        const response = await API.patch("/api/tasks/update", {
            task_id: task_id,
            description: editDescription
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        alert(response.data.message);

        setEditId("");
        setEditDescription("");

        getTasks();

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};

return (
    <div className="min-h-screen bg-white p-6">

        <div className="max-w-6xl mx-auto">

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Task Allocation
            </h1>

            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">

                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Create New Task
                </h2>

                <form onSubmit={createTask} className="space-y-4">

                    <div>
                        <label className="block text-gray-700 mb-2">
                            Select User
                        </label>

                        <select
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2"
                            required
                        >
                            <option value="">Select User</option>

                            {userdata
                              .filter((user) => user.role === "user")
                              .map((user) => (
                              <option key={user._id} value={user._id}>
                                {user.name} ({user.email})
                              </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 mb-2">
                            Task Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter task description"
                            className="w-full border border-gray-300 rounded-md p-2"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
                    >
                        Create Task
                    </button>

                    <button
    type="button"
    onClick={() => navigate("/admin/dashboard")}
    className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg"
>
    ← Back
</button>

                </form>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">

                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Allocated Tasks
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse">

                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="border p-3">S.No</th>
                                <th className="border p-3">Task ID</th>
                                <th className="border p-3">User</th>
                                <th className="border p-3">Description</th>
                                <th className="border p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.map((task, index) => (
                                <tr key={task._id}>

                                    <td className="border p-3">
                                        {index + 1}
                                    </td>

                                    <td className="border p-3">
                                        {task.task_id}
                                    </td>

                                    <td className="border p-3">
                                        {task.user_id?.name}
                                    </td>

                                    <td className="border p-3">
                                        {editId === task.task_id ? (
                                            <input
                                                value={editDescription}
                                                onChange={(e) => setEditDescription(e.target.value)}
                                                className="w-full border rounded-md p-2"
                                            />
                                        ) : (
                                            task.description
                                        )}
                                    </td>

                                    <td className="border p-3">

                                        {editId === task.task_id ? (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => updateTask(task.task_id)}
                                                    className="bg-green-600 text-white px-3 py-1 rounded"
                                                >
                                                    Save
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setEditId("");
                                                        setEditDescription("");
                                                    }}
                                                    className="bg-gray-500 text-white px-3 py-1 rounded"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        setEditId(task.task_id);
                                                        setEditDescription(task.description);
                                                    }}
                                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => deleteTask(task.task_id)}
                                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )}

                                    </td>

                                </tr>
                            ))}

                            {tasks.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center p-5 text-gray-500">
                                        No tasks allocated yet.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    </div>
);

}

export default Tasks;