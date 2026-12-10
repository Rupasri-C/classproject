import { useState, useEffect } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);

    const navigate=useNavigate();
    const [formdata, setFormdata] = useState({
        project_name: "",
        description: "",
        team_id: "",
        start_date: "",
        deadline: "",
        status: "Not Started"
    });

    const resetForm = () => {
        setFormdata({
            project_name: "",
            description: "",
            team_id: "",
            start_date: "",
            deadline: "",
            status: "Not Started"
        });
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

        console.log("Teams Response:", response.data);

        if (response.data.success) {
            setTeams(response.data.data);
        }

    } catch (error) {
        console.log("Team Fetch Error:", error.response?.data || error.message);
    }
};

    useEffect(() => {
        fetchProjects();
        fetchTeams();
    }, []);

    const handleCreateProject = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/projects/create",
                formdata,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Project created successfully!");

                setShowForm(false);
                resetForm();
                setEditMode(false);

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

        setEditMode(true);
        setShowForm(true);

    };

    const handleDelete = async (project_id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) {
            return;
        }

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

    return (

        <div className="min-h-screen bg-gray-100 p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Project Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Create and manage your projects
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            resetForm();
                            setEditMode(false);
                            setShowForm(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        + Create Project
                    </button>

                    <button
    type="button"
    onClick={() => navigate("/admin/dashboard")}
    className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg"
>
    ← Back
</button>

                </div>


                {/* Create / Update Form */}

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

                        <h2 className="text-xl font-bold text-gray-800 mb-6">
                            {editMode ? "Update Project" : "Create New Project"}
                        </h2>

                        <form onSubmit={editMode ? handleUpdateProject : handleCreateProject}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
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
                                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>


                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Assign Team
                                    </label>

                                    <select
                                        required
                                        value={formdata.team_id}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            team_id: e.target.value
                                        })}
                                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    >

                                        <option value="">
                                            Select Team
                                        </option>

                                        {teams.map((team) => (
                                            <option
                                                key={team._id}
                                                value={team._id}
                                            >
                                                {team.team_name}
                                            </option>
                                        ))}

                                    </select>
                                </div>


                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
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
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>


                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Deadline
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
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>


                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Project Status
                                    </label>

                                    <select
                                        value={formdata.status}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            status: e.target.value
                                        })}
                                        className="w-full border rounded-lg p-3"
                                    >
                                        <option value="Not Started">
                                            Not Started
                                        </option>

                                        <option value="In Progress">
                                            In Progress
                                        </option>

                                        <option value="Completed">
                                            Completed
                                        </option>

                                        <option value="On Hold">
                                            On Hold
                                        </option>

                                    </select>
                                </div>


                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Description
                                    </label>

                                    <textarea
                                        required
                                        value={formdata.description}
                                        onChange={(e) => setFormdata({
                                            ...formdata,
                                            description: e.target.value
                                        })}
                                        placeholder="Enter project description"
                                        rows="3"
                                        className="w-full border rounded-lg p-3"
                                    />

                                </div>

                            </div>


                            <div className="flex justify-end gap-3 mt-6">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditMode(false);
                                        resetForm();
                                    }}
                                    className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                                >
                                    {editMode ? "Update Project" : "Create Project"}
                                </button>

                            </div>

                        </form>

                    </div>

                )}


                {/* Statistics */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">
                            Total Projects
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {projects.length}
                        </h2>
                    </div>


                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">
                            Not Started
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {projects.filter(p => p.status === "Not Started").length}
                        </h2>
                    </div>


                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">
                            In Progress
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {projects.filter(p => p.status === "In Progress").length}
                        </h2>
                    </div>


                    <div className="bg-white p-6 rounded-xl shadow">
                        <p className="text-gray-500">
                            Completed
                        </p>

                        <h2 className="text-3xl font-bold mt-2">
                            {projects.filter(p => p.status === "Completed").length}
                        </h2>
                    </div>

                </div>


                {/* Projects Table */}

                <div className="bg-white rounded-xl shadow-md p-6">

                    <div className="mb-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            All Projects
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            View and manage all your projects
                        </p>

                    </div>


                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>

                                <tr className="border-b text-gray-500 text-sm">

                                    <th className="p-4">Project Name</th>
                                    <th className="p-4">Assigned Team</th>
                                    <th className="p-4">Start Date</th>
                                    <th className="p-4">Deadline</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>

                                </tr>

                            </thead>


                            <tbody>

                                {projects.length === 0 ? (

                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center p-8 text-gray-500"
                                        >
                                            No projects available
                                        </td>
                                    </tr>

                                ) : (

                                    projects.map((project) => (

                                        <tr
                                            key={project._id}
                                            className="border-b hover:bg-gray-50"
                                        >

                                            <td className="p-4 font-semibold text-gray-800">
                                                {project.project_name}
                                            </td>


                                            <td className="p-4 text-gray-600">
                                                {project.team_id?.team_name || "N/A"}
                                            </td>


                                            <td className="p-4 text-gray-600">
                                                {new Date(project.start_date).toLocaleDateString()}
                                            </td>


                                            <td className="p-4 text-gray-600">
                                                {new Date(project.deadline).toLocaleDateString()}
                                            </td>


                                            <td className="p-4">

                                                <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                                                    {project.status}
                                                </span>

                                            </td>


                                            <td className="p-4">

                                                <div className="flex gap-3">

                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(project)}
                                                        className="text-blue-600 font-semibold"
                                                    >
                                                        Edit
                                                    </button>


                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(project.project_id)}
                                                        className="text-red-600 font-semibold"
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