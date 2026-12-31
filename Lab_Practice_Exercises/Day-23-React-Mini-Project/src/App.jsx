import {useEffect,useState} from 'react';
import {api} from './api';
export default function App(){
  const [list,setList]=useState([]),[q,setQ]=useState(''),[msg,setMsg]=useState('Loading...');
  const load=()=>api().then(d=>{setList(d);setMsg('');}).catch(e=>setMsg(e.message));
  useEffect(()=>{load();},[]);
  const save=(s,method,path='')=>api(path,method,s).then(load).catch(e=>setMsg(e.message));
  const add=()=>{const name=prompt('Name');if(name)save({studentId:Date.now()%100000,studentName:name},'POST');};
  const edit=s=>{const name=prompt('New name',s.studentName);if(name)save({...s,studentName:name},'PUT','/'+s.studentId);};
  return <>{msg}<input placeholder="Search" onChange={e=>setQ(e.target.value)}/><button onClick={add}>Add</button>
    <ul>{list.filter(s=>s.studentName.toLowerCase().includes(q.toLowerCase())).map(s=><li key={s.studentId}>{s.studentName}
      <button onClick={()=>edit(s)}>Edit</button><button onClick={()=>save(undefined,'DELETE','/'+s.studentId)}>Delete</button></li>)}</ul></>;
}
