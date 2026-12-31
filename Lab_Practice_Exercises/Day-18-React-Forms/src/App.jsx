import {useState} from 'react';
export default function App(){
  const [f,setF]=useState({name:'',roll:'',email:'',dept:'',gender:''}), [done,setDone]=useState(null);
  return <form onSubmit={e=>{e.preventDefault();setDone(f);}}>
    {Object.keys(f).map(k=><input key={k} placeholder={k} required value={f[k]}
      type={k==='email'?'email':'text'} pattern={k==='roll'?'[A-Za-z0-9]+':undefined}
      onChange={e=>setF({...f,[k]:e.target.value})}/>)}
    <button>Register</button>{done&&<pre>{JSON.stringify(done,null,2)}</pre>}</form>;
}
