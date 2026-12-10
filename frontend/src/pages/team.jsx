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

    // Fetch all teams
    const getTeams = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await API.get("/api/teams/getallteams", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setTeams(res.data.data);
    }
    catch (error) {
        console.log(error.response?.data || error.message);
    }
};

    // Fetch registered users
    const getUsers = async () => {
    try {
        const token = localStorage.getItem("token");

        const res = await API.get("/api/users/getusers", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setUsers(res.data.data);
    }
    catch (error) {
        console.log(error.response?.data || error.message);
    }
};

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata({
            ...formdata,
            [name]: value
        });
    };

    // Handle team members selection
    const handleMembers = (e) => {

        const selectedMembers = Array.from(
            e.target.selectedOptions,
            option => option.value
        );

        setFormdata({
            ...formdata,
            team_members: selectedMembers
        });
    };

    // Create or update team
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editMode) {

               const token = localStorage.getItem("token");

await API.patch("/api/teams/update", formdata, {
    headers: {
        Authorization: `Bearer ${token}`
    }
});

                alert("Team updated successfully");

            }
            else {

                const { team_id, ...teamdata } = formdata;

                const token = localStorage.getItem("token");

await API.post("/api/teams/create", teamdata, {
    headers: {
        Authorization: `Bearer ${token}`
    }
});

                alert("Team created successfully");

            }

            setShowForm(false);
            resetForm();
            getTeams();

        }
        catch (error) {

            console.log(error.response?.data || error.message);

            alert(error.response?.data?.message || "Something went wrong");

        }

    };

    // Reset form
    const resetForm = () => {

        setFormdata({
            team_id: "",
            team_name: "",
            team_leader: "",
            team_members: [],
            description: ""
        });

        setEditMode(false);

    };

    // Edit team
    const handleEdit = (team) => {

        setFormdata({
            team_id: team.team_id,
            team_name: team.team_name,
            team_leader: team.team_leader?._id || team.team_leader,
            team_members: team.team_members.map(member =>
                member._id || member
            ),
            description: team.description
        });

        setEditMode(true);
        setShowForm(true);

    };

    // Delete team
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

        }
        catch (error) {

            console.log(error.response?.data || error.message);

            alert(error.response?.data?.message || "Delete failed");

        }

    };


    return (

        <div className="min-h-screen bg-gray-100 p-6 md:p-10">

            <div className="max-w-6xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-gray-800">
                            Team Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Create and manage project teams
                        </p>

                    </div>

                    <button
                        onClick={() => {
                            resetForm();
                            setShowForm(true);
                        }}
                        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                    >
                        + Create Team
                    </button>

                </div>


                {/* Create / Edit Form */}

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow mb-8">

                        <h2 className="text-xl font-semibold mb-6">

                            {editMode ? "Update Team" : "Create New Team"}

                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                {/* Team Name */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Team Name
                                    </label>

                                    <input
                                        type="text"
                                        name="team_name"
                                        value={formdata.team_name}
                                        onChange={handleChange}
                                        placeholder="Enter team name"
                                        required
                                        className="w-full border p-3 rounded-lg"
                                    />

                                </div>


                                {/* Team Leader */}

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Select Team Leader
                                    </label>

                                    <select
                                        name="team_leader"
                                        value={formdata.team_leader}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 p-3 rounded-lg"
                                    >
                                    <option value="">Choose Team Leader</option>

                                    {users.map((user) => (
                                        <option key={user._id} value={user._id}>
                                            {user.name} ({user.email})
                                        </option>
                                    ))}
                                   </select>
                               </div>


                                {/* Team Members */}

                                <div className="relative">

    <label className="block mb-2 font-medium">
        Select Team Members
    </label>

    <button
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="w-full border border-gray-300 p-3 rounded-lg text-left bg-white flex justify-between"
    >
        <span>
            {formdata.team_members.length > 0
                ? `${formdata.team_members.length} members selected`
                : "Choose Team Members"}
        </span>

        <span>▼</span>
    </button>

    {dropdownOpen && (

        <div className="absolute z-10 w-full bg-white border rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto">

            {users
                .filter(user =>
                    user.role !== "admin" &&
                    user._id !== formdata.team_leader
                )
                .map(user => (

                    <label
                        key={user._id}
                        className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer"
                    >

                        <input
                            type="checkbox"
                            checked={formdata.team_members.includes(user._id)}
                            onChange={(e) => {

                                if (e.target.checked) {

                                    setFormdata({
                                        ...formdata,
                                        team_members: [
                                            ...formdata.team_members,
                                            user._id
                                        ]
                                    });

                                } else {

                                    setFormdata({
                                        ...formdata,
                                        team_members: formdata.team_members.filter(
                                            id => id !== user._id
                                        )
                                    });

                                }

                            }}
                        />

                        <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-500">
                                {user.email} - {user.role}
                            </p>
                        </div>

                    </label>

                ))}

        </div>

    )}

</div>

                                {/* Description */}

                                <div>

                                    <label className="block mb-2 font-medium">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formdata.description}
                                        onChange={handleChange}
                                        placeholder="Enter team description"
                                        required
                                        className="w-full border p-3 rounded-lg"
                                        rows="4"
                                    />

                                </div>

                            </div>


                            {/* Buttons */}

                            <div className="flex gap-3 mt-6">

                                <button
    type="button"
    onClick={() => navigate("/admin/dashboard")}
    className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg"
>
    ← Back
</button>

                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                                >
                                    {editMode ? "Update Team" : "Create Team"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        resetForm();
                                    }}
                                    className="bg-gray-300 px-6 py-3 rounded-lg hover:bg-gray-400"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                )}


                {/* Teams List */}

                <div className="bg-white rounded-xl shadow overflow-hidden">

                    <div className="p-6 border-b">

                        <h2 className="text-xl font-semibold">
                            All Teams ({teams.length})
                        </h2>

                    </div>


                    {teams.length === 0 ? (

                        <p className="text-center text-gray-500 py-10">
                            No teams created yet.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50">

                                    <tr>

                                        <th className="p-4">Team Name</th>

                                        <th className="p-4">Team Leader</th>

                                        <th className="p-4">Members</th>

                                        <th className="p-4">Description</th>

                                        <th className="p-4">Actions</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {teams.map(team => (

                                        <tr
                                            key={team.team_id}
                                            className="border-t hover:bg-gray-50"
                                        >

                                            <td className="p-4 font-medium">
                                                {team.team_name}
                                            </td>

                                            <td className="p-4">
                                                {team.team_leader?.name || "N/A"}
                                            </td>

                                            <td className="p-4">
                                                {team.team_members?.length || 0}
                                            </td>

                                            <td className="p-4">
                                                {team.description}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(team)}
                                                        className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(team.team_id)}
                                                        className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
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