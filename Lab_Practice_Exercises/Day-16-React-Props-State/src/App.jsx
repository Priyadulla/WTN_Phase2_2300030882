import {useState} from 'react';
export default function App(){
  const [marks,setMarks]=useState(['','','']);
  const total=marks.reduce((a,b)=>a+Number(b),0), avg=total/marks.length;
  return <>{marks.map((m,i)=><input key={i} type="number" value={m}
    onChange={e=>setMarks(marks.map((x,j)=>j===i?e.target.value:x))}/>)}
    <p>Total {total}, Average {avg.toFixed(1)}, {marks.every(m=>Number(m)>=40)?'Pass':'Fail'}</p></>;
}
