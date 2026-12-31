import {useEffect,useRef,useState} from 'react';
export default function App(){
  const input=useRef(null); const [name,setName]=useState('');
  useEffect(()=>{input.current.focus();return()=>console.log('unmount');},[]);
  return <form onSubmit={e=>{e.preventDefault();setName(input.current.value);}}>
    <input ref={input}/><button>Save</button><p>{name}</p></form>;
}
