import { useState, useEffect } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);

    const navigate = useNavigate();

    const [formdata, setFormdata] = useState({
        project_id: "",
        project_name: "",
        description: "",
        team_id: "",
        start_date: "",
        deadline: "",
        status: "Not Started"
    });

    const selectedTeam = teams.find(
        team => team._id === formdata.team_id
    );

    const resetForm = () => {
        setFormdata({
            project_id: "",
            project_name: "",
            description: "",
            team_id: "",
            start_date: "",
            deadline: "",
            status: "Not Started"
        });

        setTasks([]);
    };

    const fetchProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/projects/getallprojects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setProjects(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const fetchTeams = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/teams/getallteams", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setTeams(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchProjects();
        fetchTeams();
    }, []);

    const handleTeamChange = (e) => {
        const teamId = e.target.value;

        setFormdata({
            ...formdata,
            team_id: teamId
        });

        const team = teams.find(item => item._id === teamId);

        if (!team) {
            setTasks([]);
            return;
        }

        const members = [
            team.team_leader,
            ...(team.team_members || [])
        ].filter(Boolean);

        const updatedTasks = members.map(member => ({
            user_id: member._id || member,
            description: "",
            deadline: ""
        }));

        setTasks(updatedTasks);
    };

    const handleTaskChange = (userId, field, value) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.user_id === userId
                    ? { ...task, [field]: value }
                    : task
            )
        );
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            if (!tasks.length) {
                alert("Please select a team");
                return;
            }

            if (tasks.some(task => !task.description.trim())) {
                alert("Please assign tasks to all team members");
                return;
            }

            if (tasks.some(task => !task.deadline)) {
                alert("Please select deadline for all tasks");
                return;
            }

            if (tasks.some(task =>
                task.deadline < formdata.start_date ||
                task.deadline > formdata.deadline
            )) {
                alert("Task deadlines must be within the project timeline");
                return;
            }

            const projectData = {
                ...formdata,
                tasks
            };

            const response = await API.post(
                "/api/projects/create",
                projectData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project created and tasks assigned successfully!");

                setShowForm(false);
                resetForm();
                fetchProjects();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Project creation failed"
            );
        }
    };

    const handleUpdateProject = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                "/api/projects/update",
                formdata,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project updated successfully!");

                setShowForm(false);
                resetForm();
                setEditMode(false);
                fetchProjects();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Project update failed"
            );
        }
    };

    const handleEdit = (project) => {
        setFormdata({
            project_id: project.project_id,
            project_name: project.project_name,
            description: project.description,
            team_id: project.team_id?._id || project.team_id,
            start_date: new Date(project.start_date)
                .toISOString()
                .split("T")[0],
            deadline: new Date(project.deadline)
                .toISOString()
                .split("T")[0],
            status: project.status
        });

        setTasks([]);
        setEditMode(true);
        setShowForm(true);
    };

    const handleDelete = async (project_id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/api/projects/delete/${project_id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project deleted successfully!");
                fetchProjects();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Project deletion failed"
            );
        }
    };

    const inputStyle = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400";

    const getStatusStyle = (status) => {
        switch (status) {
            case "Completed":
                return "bg-green-100 text-green-700";
            case "In Progress":
                return "bg-blue-100 text-blue-700";
            case "On Hold":
                return "bg-orange-100 text-orange-700";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    return (

        <div className="min-h-screen bg-white p-4 md:p-6">

            <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-6 rounded-2xl border border-purple-100 shadow-sm">

                {/* Header */}

                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-5">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Project Management
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Create projects, assign teams and allocate tasks
                        </p>
                    </div>

                    <div className="flex gap-2">

                        <button
                            type="button"
                            onClick={() => {
                                resetForm();
                                setEditMode(false);
                                setShowForm(true);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
                        >
                            + Create Project
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/dashboard")}
                            className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm"
                        >
                            ← Back
                        </button>

                    </div>

                </div>

                {/* Create / Update Form */}

                {showForm && (

                    <div className="bg-sky-100 p-4 md:p-5 rounded-xl border border-sky-200 shadow-sm mb-5">

                        <div className="flex items-center justify-between mb-4">

                            <h2 className="text-lg font-bold text-sky-900">
                                {editMode ? "Update Project" : "Create New Project"}
                            </h2>

                            <span className="text-xs font-semibold bg-white text-sky-700 px-3 py-1 rounded-full">
                                Project Details
                            </span>

                        </div>

                        <form onSubmit={editMode ? handleUpdateProject : handleCreateProject}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Project Name
                                    </label>

                                    <input
                                        type="text"
                                        required
                                        value={formdata.project_name}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            project_name: e.target.value
                                        })}
                                        placeholder="Enter project name"
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Assign Team
                                    </label>

                                    <select
                                        required
                                        disabled={editMode}
                                        value={formdata.team_id}
                                        onChange={handleTeamChange}
                                        className={`${inputStyle} disabled:bg-gray-100`}
                                    >
                                        <option value="">Select Team</option>

                                        {teams.map(team => (
                                            <option key={team._id} value={team._id}>
                                                {team.team_name}
                                            </option>
                                        ))}

                                    </select>

                                    {editMode && (
                                        <p className="text-xs text-gray-500 mt-1">
                                            Team cannot be changed while editing.
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Start Date
                                    </label>

                                    <input
                                        type="date"
                                        required
                                        value={formdata.start_date}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            start_date: e.target.value
                                        })}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Project Deadline
                                    </label>

                                    <input
                                        type="date"
                                        required
                                        min={formdata.start_date}
                                        value={formdata.deadline}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            deadline: e.target.value
                                        })}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Project Status
                                    </label>

                                    <select
                                        value={formdata.status}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            status: e.target.value
                                        })}
                                        className={inputStyle}
                                    >
                                        <option value="Not Started">Not Started</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                        <option value="On Hold">On Hold</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Description
                                    </label>

                                    <textarea
                                        required
                                        rows="2"
                                        value={formdata.description}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            description: e.target.value
                                        })}
                                        placeholder="Enter project description"
                                        className={inputStyle}
                                    />
                                </div>

                            </div>

                            {/* Selected Team Details */}

                            {selectedTeam && (

                                <div className="mt-5 border border-purple-200 rounded-xl p-4 bg-purple-100">

                                    <h3 className="text-base font-bold text-purple-900 mb-3">
                                        Selected Team Details
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                                        <div className="bg-pink-100 border border-pink-200 rounded-lg p-3">

                                            <h4 className="text-sm font-semibold text-pink-800 mb-2">
                                                Team Leader
                                            </h4>

                                            <p className="text-sm font-semibold text-gray-800">
                                                {selectedTeam.team_leader?.name || "N/A"}
                                            </p>

                                            <p className="text-xs text-gray-600 mt-1">
                                                {selectedTeam.team_leader?.email || ""}
                                            </p>

                                        </div>

                                        <div className="bg-emerald-100 border border-emerald-200 rounded-lg p-3">

                                            <h4 className="text-sm font-semibold text-emerald-800 mb-2">
                                                Team Members ({selectedTeam.team_members?.length || 0})
                                            </h4>

                                            <div className="space-y-2 max-h-28 overflow-y-auto">

                                                {selectedTeam.team_members?.map(member => (

                                                    <div
                                                        key={member._id}
                                                        className="flex flex-wrap justify-between gap-1 border-b border-emerald-200 last:border-0 pb-1"
                                                    >
                                                        <span className="text-sm font-medium text-gray-800">
                                                            {member.name}
                                                        </span>

                                                        <span className="text-xs text-gray-600">
                                                            {member.email}
                                                        </span>
                                                    </div>

                                                ))}

                                                {selectedTeam.team_members?.length === 0 && (
                                                    <p className="text-xs text-gray-600">
                                                        No team members available.
                                                    </p>
                                                )}

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            )}

                            {/* Task Assignment */}

                            {!editMode && selectedTeam && (

                                <div className="mt-5 bg-orange-100 border border-orange-200 rounded-xl p-4">

                                    <div className="flex items-center justify-between mb-3">

                                        <div>
                                            <h3 className="text-base font-bold text-orange-900">
                                                Assign Tasks
                                            </h3>

                                            <p className="text-xs text-gray-600 mt-1">
                                                Assign individual tasks and deadlines to team members.
                                            </p>
                                        </div>

                                        <span className="text-xs bg-white text-orange-700 px-3 py-1 rounded-full font-semibold">
                                            {tasks.length} Members
                                        </span>

                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                                        {tasks.map((task, index) => {

                                            const member = [
                                                selectedTeam.team_leader,
                                                ...(selectedTeam.team_members || [])
                                            ].find(user => user?._id === task.user_id);

                                            return (

                                                <div
                                                    key={task.user_id}
                                                    className={`border rounded-lg p-3 ${
                                                        index % 2 === 0
                                                            ? "bg-orange-50 border-orange-200"
                                                            : "bg-amber-50 border-amber-200"
                                                    }`}
                                                >

                                                    <div className="mb-2">

                                                        <h4 className="text-sm font-semibold text-gray-800">
                                                            {member?.name || "Team Member"}
                                                        </h4>

                                                        <p className="text-xs text-gray-600">
                                                            {member?.email || ""}
                                                        </p>

                                                    </div>

                                                    <label className="block text-xs font-medium text-gray-700 mb-1">
                                                        Task Description
                                                    </label>

                                                    <textarea
                                                        required
                                                        rows="2"
                                                        value={task.description}
                                                        onChange={(e) =>
                                                            handleTaskChange(
                                                                task.user_id,
                                                                "description",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder={`Enter task for ${member?.name || "member"}`}
                                                        className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-300"
                                                    />

                                                    <label className="block text-xs font-medium text-gray-700 mt-3 mb-1">
                                                        Task Deadline
                                                    </label>

                                                    <input
                                                        type="date"
                                                        required
                                                        min={formdata.start_date}
                                                        max={formdata.deadline}
                                                        value={task.deadline}
                                                        onChange={(e) =>
                                                            handleTaskChange(
                                                                task.user_id,
                                                                "deadline",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-orange-300"
                                                    />

                                                </div>

                                            );

                                        })}

                                    </div>

                                </div>

                            )}

                            {/* Form Buttons */}

                            <div className="flex justify-end gap-2 mt-5 pt-3 border-t border-sky-200">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditMode(false);
                                        resetForm();
                                    }}
                                    className="bg-white hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-sm"
                                >
                                    {editMode ? "Update Project" : "Create Project & Assign Tasks"}
                                </button>

                            </div>

                        </form>

                    </div>

                )}

                {/* Statistics */}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">

                    <div className="bg-blue-100 p-4 rounded-xl border border-blue-200 shadow-sm">
                        <p className="text-xs font-semibold text-blue-800">
                            Total Projects
                        </p>

                        <h2 className="text-2xl font-bold text-blue-950 mt-1">
                            {projects.length}
                        </h2>
                    </div>

                    <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-xs font-semibold text-slate-700">
                            Not Started
                        </p>

                        <h2 className="text-2xl font-bold text-slate-900 mt-1">
                            {projects.filter(p => p.status === "Not Started").length}
                        </h2>
                    </div>

                    <div className="bg-amber-100 p-4 rounded-xl border border-amber-200 shadow-sm">
                        <p className="text-xs font-semibold text-amber-800">
                            In Progress
                        </p>

                        <h2 className="text-2xl font-bold text-amber-950 mt-1">
                            {projects.filter(p => p.status === "In Progress").length}
                        </h2>
                    </div>

                    <div className="bg-green-100 p-4 rounded-xl border border-green-200 shadow-sm">
                        <p className="text-xs font-semibold text-green-800">
                            Completed
                        </p>

                        <h2 className="text-2xl font-bold text-green-950 mt-1">
                            {projects.filter(p => p.status === "Completed").length}
                        </h2>
                    </div>

                </div>

                {/* All Projects */}

                <div className="bg-violet-100 rounded-xl border border-violet-200 shadow-sm p-4">

                    <div className="mb-3">

                        <h2 className="text-lg font-bold text-violet-950">
                            All Projects
                        </h2>

                        <p className="text-xs text-gray-600 mt-1">
                            View and manage all your projects
                        </p>

                    </div>

                    <div className="overflow-x-auto rounded-lg">

                        <table className="w-full text-left bg-white">

                            <thead>
                                <tr className="bg-indigo-100 text-indigo-900 text-xs border-b border-indigo-200">
                                    <th className="px-3 py-3">Project Name</th>
                                    <th className="px-3 py-3">Assigned Team</th>
                                    <th className="px-3 py-3">Team Leader</th>
                                    <th className="px-3 py-3">Start Date</th>
                                    <th className="px-3 py-3">Deadline</th>
                                    <th className="px-3 py-3">Status</th>
                                    <th className="px-3 py-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {projects.length === 0 ? (

                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-8 text-sm text-gray-500"
                                        >
                                            No projects available
                                        </td>
                                    </tr>

                                ) : (

                                    projects.map(project => (

                                        <tr
                                            key={project._id}
                                            className="border-b border-violet-100 last:border-0 odd:bg-white even:bg-violet-50 hover:bg-blue-50 text-sm transition"
                                        >

                                            <td className="px-3 py-3 font-semibold text-gray-800">
                                                {project.project_name}
                                            </td>

                                            <td className="px-3 py-3 text-gray-600">
                                                {project.team_id?.team_name || "N/A"}
                                            </td>

                                            <td className="px-3 py-3 text-gray-600">
                                                {project.team_id?.team_leader?.name || "N/A"}
                                            </td>

                                            <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                                                {new Date(project.start_date).toLocaleDateString()}
                                            </td>

                                            <td className="px-3 py-3 text-gray-600 whitespace-nowrap">
                                                {new Date(project.deadline).toLocaleDateString()}
                                            </td>

                                            <td className="px-3 py-3">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusStyle(project.status)}`}>
                                                    {project.status}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex gap-3">

                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(project)}
                                                        className="text-blue-600 hover:text-blue-800 font-medium"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(project.project_id)}
                                                        className="text-red-500 hover:text-red-700 font-medium"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Projects;
