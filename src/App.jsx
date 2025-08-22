import { useContext, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";

function App() {
  const [user, setUser] = useState(null);
  const [loggedInUserdata, setLoggedInUserdata] = useState(null);
  const [userData, setUserdata] = useContext(AuthContext)
  
  useEffect (() =>{
    const loggedInUser = localStorage.getItem("loggedInUSer")
    if(loggedInUser){
       const userData =JSON.parse(loggedInUser)
       setUser(userData.role)
       setLoggedInUserdata(userData.data)
      }
    

  },[]) 
 
  
  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "1234") {
      setUser("admin");
      localStorage.setItem('loggedInUser', JSON.stringify({role :'admin'}))
    } else if (userData) {
      const employee =userData.find((e)=>email == e.email && e.password == e.password)
      if(employee){
        setUser('employee');
        setLoggedInUserdata(employee)
      localStorage.setItem('loggedInUser', JSON.stringify({role :'employee', data:employee}))
      }
      
    } else {
      alert("invalid details");
    }
  };

  

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == 'admin' ? <AdminDashboard changeUser={setUser}/> :(user == 'employee'?<EmployeeDashboard changeUser={setUser} data ={loggedInUserdata}/>:null)}
      
    </>
  );
}

export default App;
