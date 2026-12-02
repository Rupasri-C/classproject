import {useState} from "react";
import { useEffect } from "react";
import API from "../../components/api";


function AdminUserdetails() {
    const[userdata,setUserdata]=useState([])
    useEffect(()=>{
        const getdata=async()=>{
            try{
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getusers",{
                    headers:{
                        "Authorization": `Bearer ${token}`
                    }
                });

                if(response.data.success===true){
                    setUserdata(response.data.data)
                }else{
                    console.log(response.data.message)
                }

            }catch(error){
                 console.log(error.response?.data || error.message);

            }
        };
        getdata();
    },[])
    return ( 
        <table>
            <thead>
                <tr>
                <th>s.no</th>
                <th>userid</th>
                <th>username</th>
                <th>useremail</th>
                <th>userage</th>
                </tr>
            </thead>
            <tbody>
            {userdata.map((user, index) => (
                <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user._id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                </tr>
            ))}
        </tbody>
        </table>
     );
}


export default AdminUserdetails;