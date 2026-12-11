import { useState, useEffect } from "react";
import API from "../components/api";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getDashboard();
    }, []);

    const getDashboard = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/users/mydashboard", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setDashboard(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const remainingDays = (deadline) => {

        if (!deadline) return "N/A";

        const today = new Date();
        const endDate = new Date(deadline);

        today.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);

        const difference = Math.ceil(
            (endDate - today) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) return "Deadline Passed";
        if (difference === 0) return "Due Today";

        return `${difference} Days Left`;
    };

    const getStatusStyle = (status) => {

        if (status === "Completed") {
            return "bg-green-100 text-green-700";
        }

        if (status === "In Progress") {
            return "bg-blue-100 text-blue-700";
        }

        if (status === "On Hold") {
            return "bg-orange-100 text-orange-700";
        }

        return "bg-gray-100 text-gray-700";
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <p className="text-lg font-semibold text-blue-600">
                    Loading Dashboard...
                </p>
            </div>
        );
    }

    if (!dashboard) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <p className="text-red-600 font-semibold">
                    unable to load dashboard.
                </p>
            </div>
        );
    }

    const { user, teams, projects, tasks } = dashboard;

    return (

        <div className="min-h-screen bg-white p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Welcome all */}

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-6">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Welcome, {user?.name}!
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Here's your personal workspace and project overview.
                    </p>

                </div>

                {/* Profile */}

                <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-800 mb-5">
                        My Profile
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        <div>
                            <p className="text-sm text-gray-500">Name</p>
                            <p className="font-semibold text-gray-800 mt-1">
                                {user?.name || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-semibold text-gray-800 mt-1 break-all">
                                {user?.email || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Account Role</p>
                            <p className="font-semibold text-blue-700 mt-1">
                                {user?.role || "User"}
                            </p>
                        </div>

                    </div>

                </div>

                {/* My Team */}

                <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-800 mb-5">
                        My Team
                    </h2>

                    {teams.length === 0 ? (

                        <p className="text-center text-gray-500 bg-gray-50 rounded-lg p-5">
                            You are not assigned to any team yet.
                        </p>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {teams.map(team => (

                                <div
                                    key={team.team_id}
                                    className="border border-gray-200 rounded-lg p-5"
                                >

                                    <h3 className="text-lg font-bold text-gray-800">
                                        {team.team_name}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-2">
                                        {team.description}
                                    </p>

                                    <div className="mt-4">

                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                            team.position === "Team Leader"
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-gray-100 text-gray-700"
                                        }`}>
                                            {team.position}
                                        </span>

                                    </div>

                                    <div className="mt-5">

                                        <p className="text-sm font-semibold text-gray-600 mb-2">
                                            Team Leader
                                        </p>

                                        <p className="font-medium text-gray-800">
                                            {team.team_leader?.name || "N/A"}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {team.team_leader?.email || ""}
                                        </p>

                                    </div>

                                    <div className="mt-5">

                                        <p className="text-sm font-semibold text-gray-600 mb-2">
                                            Team Members
                                        </p>

                                        {team.team_members?.length > 0 ? (

                                            <div className="space-y-2">

                                                {team.team_members.map(member => (

                                                    <div
                                                        key={member._id}
                                                        className="bg-gray-50 rounded-lg p-3"
                                                    >
                                                        <p className="font-medium text-gray-800">
                                                            {member.name}
                                                        </p>

                                                        <p className="text-xs text-gray-500">
                                                            {member.email}
                                                        </p>
                                                    </div>

                                                ))}

                                            </div>

                                        ) : (

                                            <p className="text-sm text-gray-500">
                                                No team members
                                            </p>

                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                {/* My Projects */}

                <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-bold text-gray-800">
                            My Projects
                        </h2>

                        <span className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-semibold">
                            {projects.length} Projects
                        </span>

                    </div>

                    {projects.length === 0 ? (

                        <p className="text-center text-gray-500 bg-gray-50 rounded-lg p-5">
                            No project assigned to your team yet.
                        </p>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {projects.map(project => (

                                <div
                                    key={project._id}
                                    className="border border-gray-200 rounded-lg p-5"
                                >

                                    <div className="flex justify-between items-start gap-3">

                                        <h3 className="text-lg font-bold text-gray-800">
                                            {project.project_name}
                                        </h3>

                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(project.status)}`}>
                                            {project.status}
                                        </span>

                                    </div>

                                    <p className="text-gray-500 mt-3 text-sm">
                                        {project.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mt-5">

                                        <div className="bg-gray-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500">
                                                Start Date
                                            </p>

                                            <p className="font-semibold text-gray-800 mt-1">
                                                {formatDate(project.start_date)}
                                            </p>
                                        </div>

                                        <div className="bg-gray-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500">
                                                Deadline
                                            </p>

                                            <p className="font-semibold text-gray-800 mt-1">
                                                {formatDate(project.deadline)}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="mt-4 border-t pt-4">

                                        <p className="text-sm text-gray-500">
                                            Project Timeline
                                        </p>

                                        <p className="font-semibold text-blue-700 mt-1">
                                            {remainingDays(project.deadline)}
                                        </p>

                                    </div>

                                    <div className="mt-3">

                                        <p className="text-sm text-gray-500">
                                            Assigned Team
                                        </p>

                                        <p className="font-semibold text-gray-800 mt-1">
                                            {project.team_id?.team_name || "N/A"}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

                {/* My Tasks */}

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-bold text-gray-800">
                            My Tasks
                        </h2>

                        <span className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-semibold">
                            {tasks.length} Tasks
                        </span>

                    </div>

                    {tasks.length === 0 ? (

                        <p className="text-center text-gray-500 bg-gray-50 rounded-lg p-5">
                            No tasks assigned to you yet.
                        </p>

                    ) : (

                        <div className="space-y-3">

                            {tasks.map(task => (

                                <div
                                    key={task.task_id}
                                    className="border border-gray-200 rounded-lg p-4"
                                >

                                    <div className="flex flex-wrap justify-between gap-3">

                                        <div>

                                            <p className="text-sm text-blue-600 font-semibold">
                                                {task.task_id}
                                            </p>

                                            <h3 className="font-semibold text-gray-800 mt-1">
                                                {task.description}
                                            </h3>

                                        </div>

                                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm h-fit">
                                            {task.project_id?.project_name || "N/A"}
                                        </span>

                                    </div>

                                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">

                                        <p>
                                            Team: {task.team_id?.team_name || "N/A"}
                                        </p>

                                        <p>
                                            Project ID: {task.project_id?.project_id || "N/A"}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
