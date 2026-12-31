const students=['Asha','Ravi','Meena','John','Sara'];
const StudentCard=({name})=><li>{name}</li>;
export default function App(){
  return <><header>Students</header><ul>{students.map(n=><StudentCard key={n} name={n}/>)}</ul><footer>WTN</footer></>;
}
