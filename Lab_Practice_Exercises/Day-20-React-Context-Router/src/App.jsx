import {createContext,useContext,useState} from 'react';
import {BrowserRouter,Routes,Route,Link,Navigate} from 'react-router-dom';
const Auth=createContext();
function Login(){const {setUser}=useContext(Auth);return <button onClick={()=>setUser('student')}>Log in</button>;}
function Dashboard(){return useContext(Auth).user?<h2>Dashboard</h2>:<Navigate to="/"/>;}
export default function App(){
  const [user,setUser]=useState(null);
  return <Auth.Provider value={{user,setUser}}><BrowserRouter>
    <Link to="/">Home</Link> <Link to="/student">Student</Link>
    <Routes><Route path="/" element={<Login/>}/><Route path="/student" element={<Dashboard/>}/></Routes>
  </BrowserRouter></Auth.Provider>;
}
