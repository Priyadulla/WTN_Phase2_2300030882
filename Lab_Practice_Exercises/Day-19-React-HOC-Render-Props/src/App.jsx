import {useEffect} from 'react';
const withLogger=C=>props=>{useEffect(()=>console.log(C.name,'mounted'),[]);return <C {...props}/>;};
function StudentList(){return <p>Students</p>;}
const Logged=withLogger(StudentList);
const Data=({render})=>render(['Java','React']);
export default function App(){return <><Logged/><Data render={c=><p>{c.join(', ')}</p>}/></>;}
