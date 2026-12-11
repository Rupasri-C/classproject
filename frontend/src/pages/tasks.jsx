import { useState, useEffect } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getTasks();
    }, []);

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

        <div className="min-h-screen bg-white p-4 md:p-6">

            <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-6 rounded-2xl border border-purple-100 shadow-sm">

                {/* Header */}

                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-6">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Task Allocation
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            View and manage all assigned tasks
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/dashboard")}
                        className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm"
                    >
                        ← Back
                    </button>

                </div>

                {/* Task Statistics */}

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">

                    <div className="bg-blue-100 border border-blue-200 rounded-xl p-4 shadow-sm">

                        <p className="text-xs font-semibold text-blue-800">
                            Total Tasks
                        </p>

                        <h2 className="text-2xl font-bold text-blue-950 mt-1">
                            {tasks.length}
                        </h2>

                    </div>

                    <div className="bg-purple-100 border border-purple-200 rounded-xl p-4 shadow-sm">

                        <p className="text-xs font-semibold text-purple-800">
                            Assigned Members
                        </p>

                        <h2 className="text-2xl font-bold text-purple-950 mt-1">
                            {new Set(tasks.map(task => task.user_id?._id).filter(Boolean)).size}
                        </h2>

                    </div>

                    <div className="bg-pink-100 border border-pink-200 rounded-xl p-4 shadow-sm">

                        <p className="text-xs font-semibold text-pink-800">
                            Projects Involved
                        </p>

                        <h2 className="text-2xl font-bold text-pink-950 mt-1">
                            {new Set(tasks.map(task => task.project_id?._id).filter(Boolean)).size}
                        </h2>

                    </div>

                </div>

                {/* Allocated Tasks */}

                <div className="bg-violet-100 border border-violet-200 rounded-xl p-4 shadow-sm">

                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">

                        <div>
                            <h2 className="text-lg font-bold text-violet-950">
                                Allocated Tasks
                            </h2>

                            <p className="text-xs text-gray-600 mt-1">
                                View and manage individual member tasks
                            </p>
                        </div>

                        <span className="bg-white text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                            {tasks.length} Tasks
                        </span>

                    </div>

                    <div className="overflow-x-auto rounded-lg">

                        <table className="w-full border-collapse bg-white">

                            <thead>

                                <tr className="bg-indigo-100 text-indigo-900 text-left text-xs">

                                    <th className="border border-indigo-200 p-3">S.No</th>
                                    <th className="border border-indigo-200 p-3">Task ID</th>
                                    <th className="border border-indigo-200 p-3">Member</th>
                                    <th className="border border-indigo-200 p-3">Project</th>
                                    <th className="border border-indigo-200 p-3">Team</th>
                                    <th className="border border-indigo-200 p-3">Description</th>
                                    <th className="border border-indigo-200 p-3">Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {tasks.map((task, index) => (

                                    <tr
                                        key={task._id}
                                        className="odd:bg-white even:bg-purple-50 hover:bg-blue-50 transition text-sm"
                                    >

                                        <td className="border border-purple-100 p-3 text-gray-700">
                                            {index + 1}
                                        </td>

                                        <td className="border border-purple-100 p-3">

                                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap">
                                                {task.task_id}
                                            </span>

                                        </td>

                                        <td className="border border-purple-100 p-3 font-medium text-gray-800">
                                            {task.user_id?.name || "N/A"}
                                        </td>

                                        <td className="border border-purple-100 p-3 text-gray-700">
                                            {task.project_id?.project_name || "N/A"}
                                        </td>

                                        <td className="border border-purple-100 p-3">

                                            <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-md text-xs font-medium">
                                                {task.team_id?.team_name || "N/A"}
                                            </span>

                                        </td>

                                        <td className="border border-purple-100 p-3 min-w-52">

                                            {editId === task.task_id ? (

                                                <input
                                                    value={editDescription}
                                                    onChange={(e) => setEditDescription(e.target.value)}
                                                    className="w-full border border-orange-300 rounded-md p-2 bg-orange-50 outline-none focus:ring-2 focus:ring-orange-200"
                                                />

                                            ) : (

                                                <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 text-gray-700">
                                                    {task.description}
                                                </div>

                                            )}

                                        </td>

                                        <td className="border border-purple-100 p-3">

                                            {editId === task.task_id ? (

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => updateTask(task.task_id)}
                                                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md text-xs font-medium"
                                                    >
                                                        Save
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setEditId("");
                                                            setEditDescription("");
                                                        }}
                                                        className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1.5 rounded-md text-xs font-medium"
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
                                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-xs font-medium"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => deleteTask(task.task_id)}
                                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-medium"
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
                                        <td
                                            colSpan="7"
                                            className="text-center p-8 text-gray-500 bg-white"
                                        >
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
