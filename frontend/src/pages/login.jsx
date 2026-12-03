import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import API from "../components/api";
import {jwtDecode} from "jwt-decode";

function Login() {

    const navigate = useNavigate();
    const location = useLocation();
    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    //function print() {
    // console.log("Printing inside print function");
    // console.log(logindata);
  // }
  function handlechange(e){
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
    });
  }
 const handleSubmit = async (event) => {
    event.preventDefault();
    try{
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        
        localStorage.setItem("token", response.data.token)
        const decode=jwtDecode(response.data.token);
        const role = decode.role;
        console.log("Decoded Token:", decode);
        console.log("Role:", decode.role);
        alert("login success");
        if(decode.role==="admin"){
          navigate("/admin/dashboard",{state:response.data})
        }else{
          navigate("/dashboard", {state:response.data})

        }
      }
    } catch(error) {
    console.log("Login! Error:", error);
    console.log("Error Response:", error.response?.data || error.message);
}
  };
 return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
            <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Login</h1>
            <form onSubmit={handleSubmit} className="space-y-5">
            <div> <label className="block text-gray-700 font-semibold mb-2">Email</label>
             <input type="email" id="email" required  placeholder="Enter your email"
              name="email" onChange={handlechange} className="w-full border border-gray-300 
              rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"/></div>

             <div><label className="block text-gray-700 font-semibold mb-2">Password</label>
              <input type="password" id="password" required placeholder="Enteryour password"
              name="password" onChange={handlechange} className="w-full border border-gray-300 
              rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"/></div>

              <button type="submit"  className="w-full bg-blue-600 text-white font-semibold py-3 
              rounded-lg hover:bg-blue-700 transition duration-300">Submit</button>

             
              </form>
            </div>
        </div>
    );
}
export default Login;