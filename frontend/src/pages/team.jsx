import { useState, useEffect } from "react";
import API from "../components/api";
import { useNavigate } from "react-router-dom";

function Team() {

    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);

    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const navigate = useNavigate();

    const [formdata, setFormdata] = useState({
        team_id: "",
        team_name: "",
        team_leader: "",
        team_members: [],
        description: ""
    });

    useEffect(() => {
        getTeams();
        getUsers();
    }, []);

    const getTeams = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/teams/getallteams", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTeams(res.data.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const getUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/users/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsers(res.data.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "team_leader") {

            const updatedMembers = formdata.team_members.filter(
                id => id !== value
            );

            setFormdata({
                ...formdata,
                team_leader: value,
                team_members: updatedMembers
            });

            return;
        }

        setFormdata({
            ...formdata,
            [name]: value
        });
    };

    const handleMembers = (userId, checked) => {

        let updatedMembers;

        if (checked) {
            updatedMembers = [...formdata.team_members, userId];
        } else {
            updatedMembers = formdata.team_members.filter(
                id => id !== userId
            );
        }

        setFormdata({
            ...formdata,
            team_members: updatedMembers
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            if (!formdata.team_members.length) {
                alert("Please select at least one team member");
                return;
            }

            if (!editMode) {

                await API.post("/api/teams/create", formdata, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Team created successfully");

            } else {

                await API.patch("/api/teams/update", formdata, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Team updated successfully");
            }

            setShowForm(false);
            resetForm();
            getTeams();

        } catch (error) {

            console.log(error.response?.data || error.message);

            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const resetForm = () => {

        setFormdata({
            team_id: "",
            team_name: "",
            team_leader: "",
            team_members: [],
            description: ""
        });

        setEditMode(false);
        setDropdownOpen(false);
    };

    const handleEdit = (team) => {

        setFormdata({
            team_id: team.team_id,
            team_name: team.team_name,
            team_leader: team.team_leader?._id || team.team_leader,
            team_members: team.team_members?.map(member =>
                member._id || member
            ) || [],
            description: team.description
        });

        setEditMode(true);
        setShowForm(true);
    };

    const handleDelete = async (team_id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this team?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await API.delete(`/api/teams/delete/${team_id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Team deleted successfully");

            getTeams();

        } catch (error) {

            console.log(error.response?.data || error.message);

            alert(error.response?.data?.message || "Delete failed");
        }
    };

    return (

        <div className="min-h-screen bg-white p-4 md:p-6">

            <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-6 rounded-2xl border border-purple-100 shadow-sm">

                {/* Header */}

                <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Team Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Create and manage your teams
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            resetForm();
                            setShowForm(true);
                        }}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 shadow-md transition"
                    >
                        + Create Team
                    </button>

                </div>

                {/* Create / Edit Form */}

                {showForm && (

                    <div className="bg-sky-100 border border-sky-200 p-5 md:p-6 rounded-2xl shadow-sm mb-7">

                        <h2 className="text-xl font-bold text-sky-900 mb-6">
                            {editMode ? "Update Team" : "Create New Team"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                {/* Team Name */}

                                <div>
                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Team Name
                                    </label>

                                    <input
                                        type="text"
                                        name="team_name"
                                        value={formdata.team_name}
                                        onChange={handleChange}
                                        placeholder="Enter team name"
                                        required
                                        className="w-full bg-white border border-sky-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                                    />
                                </div>

                                {/* Team Leader */}

                                <div>
                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Select Team Leader
                                    </label>

                                    <select
                                        name="team_leader"
                                        value={formdata.team_leader}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white border border-sky-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                                    >

                                        <option value="">
                                            Choose Team Leader
                                        </option>

                                        {users
                                            .filter(user => user.role === "user")
                                            .map(user => (

                                                <option
                                                    key={user._id}
                                                    value={user._id}
                                                >
                                                    {user.name} ({user.email})
                                                </option>

                                            ))}

                                    </select>
                                </div>

                                {/* Team Members */}

                                <div className="relative">

                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Select Team Members
                                    </label>

                                    <button
                                        type="button"
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="w-full border border-emerald-200 p-3 rounded-lg text-left bg-white flex justify-between items-center hover:bg-emerald-50"
                                    >

                                        <span className="text-gray-700">
                                            {formdata.team_members.length > 0
                                                ? `${formdata.team_members.length} members selected`
                                                : "Choose Team Members"}
                                        </span>

                                        <span className="text-emerald-700">
                                            ▼
                                        </span>

                                    </button>

                                    {dropdownOpen && (

                                        <div className="absolute z-10 w-full bg-white border border-emerald-200 rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto">

                                            {users
                                                .filter(user =>
                                                    user.role === "user" &&
                                                    user._id !== formdata.team_leader
                                                )
                                                .map(user => (

                                                    <label
                                                        key={user._id}
                                                        className="flex items-center gap-3 p-3 hover:bg-emerald-50 cursor-pointer"
                                                    >

                                                        <input
                                                            type="checkbox"
                                                            checked={formdata.team_members.includes(user._id)}
                                                            onChange={(e) =>
                                                                handleMembers(
                                                                    user._id,
                                                                    e.target.checked
                                                                )
                                                            }
                                                        />

                                                        <div>
                                                            <p className="font-medium text-gray-800">
                                                                {user.name}
                                                            </p>

                                                            <p className="text-sm text-gray-500">
                                                                {user.email}
                                                            </p>
                                                        </div>

                                                    </label>

                                                ))}

                                        </div>
                                    )}

                                </div>

                                {/* Description */}

                                <div className="md:col-span-2">

                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Team Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formdata.description}
                                        onChange={handleChange}
                                        placeholder="Enter team description"
                                        required
                                        rows="3"
                                        className="w-full bg-white border border-sky-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                                    />

                                </div>

                            </div>

                            {/* Buttons */}

                            <div className="flex gap-3 mt-6 flex-wrap">

                                <button
                                    type="button"
                                    onClick={() => navigate("/admin/dashboard")}
                                    className="bg-slate-600 text-white px-5 py-3 rounded-lg hover:bg-slate-700 transition"
                                >
                                    ← Back
                                </button>

                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-sm"
                                >
                                    {editMode ? "Update Team" : "Create Team"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        resetForm();
                                    }}
                                    className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>
                )}

                {/* Teams List */}

                <div className="bg-violet-100 border border-violet-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="p-5 md:p-6 border-b border-violet-200 flex justify-between items-center">

                        <div>
                            <h2 className="text-xl font-bold text-violet-900">
                                All Teams
                            </h2>

                            <p className="text-sm text-violet-700 mt-1">
                                Manage your existing teams
                            </p>
                        </div>

                        <span className="bg-white text-violet-800 px-4 py-2 rounded-lg font-bold shadow-sm">
                            {teams.length} Teams
                        </span>

                    </div>

                    {teams.length === 0 ? (

                        <p className="text-center text-gray-500 py-10">
                            No teams created yet.
                        </p>

                    ) : (

                        <div className="overflow-x-auto p-3 md:p-4">

                            <table className="w-full text-left border-separate border-spacing-y-2">

                                <thead>

                                    <tr className="bg-indigo-200 text-indigo-950">

                                        <th className="p-4 rounded-l-lg">Team Name</th>
                                        <th className="p-4">Team Leader</th>
                                        <th className="p-4">Members</th>
                                        <th className="p-4">Description</th>
                                        <th className="p-4 rounded-r-lg">Actions</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {teams.map((team, index) => (

                                        <tr
                                            key={team.team_id}
                                            className={`${index % 2 === 0 ? "bg-white" : "bg-purple-50"} shadow-sm hover:bg-indigo-50 transition`}
                                        >

                                            <td className="p-4 font-semibold text-gray-800 rounded-l-lg">
                                                {team.team_name}
                                            </td>

                                            <td className="p-4">

                                                <span className="inline-block bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">
                                                    {team.team_leader?.name || "N/A"}
                                                </span>

                                            </td>

                                            <td className="p-4">

                                                <span className="inline-block bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-semibold">
                                                    {team.team_members?.length || 0} Members
                                                </span>

                                            </td>

                                            <td className="p-4 text-gray-700 min-w-48">
                                                {team.description}
                                            </td>

                                            <td className="p-4 rounded-r-lg">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(team)}
                                                        className="bg-amber-500 text-white px-3 py-2 rounded-lg hover:bg-amber-600 transition"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(team.team_id)}
                                                        className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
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

                    )}

                </div>

            </div>

        </div>
    );
}

export default Team;
