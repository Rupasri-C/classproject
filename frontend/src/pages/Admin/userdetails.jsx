import { useState, useEffect } from "react";
import API from "../../components/api";
import { useNavigate } from "react-router-dom";

function AdminUserdetails() {

    const [userdata, setUserdata] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getusers", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            User Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            View and manage registered users
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/tasks")}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
                    >
                        + Create Task
                    </button>

                </div>

                <div className="bg-white rounded-xl shadow-md overflow-hidden">

                    <div className="p-5 border-b border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800">
                            Registered Users
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Total Users: {userdata.length}
                        </p>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-blue-50 text-gray-700">
                                <tr>
                                    <th className="px-6 py-4">S.No</th>
                                    <th className="px-6 py-4">User ID</th>
                                    <th className="px-6 py-4">Username</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Age</th>
                                </tr>
                            </thead>

                            <tbody>
                                {userdata.map((user, index) => (
                                    <tr
                                        key={user._id}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                                    >
                                        <td className="px-6 py-4 text-gray-600">
                                            {index + 1}
                                        </td>

                                        <td className="px-6 py-4 text-gray-500 text-sm">
                                            {user._id}
                                        </td>

                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {user.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {user.age}
                                        </td>
                                    </tr>
                                ))}

                                {userdata.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-10 text-gray-500">
                                            No users found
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

export default AdminUserdetails;