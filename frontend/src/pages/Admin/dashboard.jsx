import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-10">

            <div className="max-w-6xl mx-auto">

                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome, Administrator! Manage your application here.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* User Details */}
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">
                            User Details
                        </h2>

                        <p className="text-gray-500 mb-6">
                            View and manage all registered users.
                        </p>

                        <button
                            onClick={() => navigate("/admin/userdetails")}
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                        >
                            View Users
                        </button>
                    </div>

                    {/* Create Project */}
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">
                            Create Project
                        </h2>

                        <p className="text-gray-500 mb-6">
                            Create Project and assign tasks to registered users.
                        </p>

                        <button
                            onClick={() => navigate("/projects")}
                            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                        >
                            Create Project
                        </button>
                    </div>

                    {/* Create Team */}
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">
                            Create Team
                        </h2>

                        <p className="text-gray-500 mb-6">
                            Create teams and manage team members.
                        </p>

                        <button
                            onClick={() => navigate("/team")}
                            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
                        >
                            Manage Teams
                        </button>
                    </div>

                    {/* MAnage Tasks */}
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">
                            Manage Tasks
                        </h2>

                        <p className="text-gray-500 mb-6">
                            View and Manage the tasks.
                        </p>

                        <button
                            onClick={() => navigate("/tasks")}
                            className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700"
                        >
                            Manage Tasks
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;