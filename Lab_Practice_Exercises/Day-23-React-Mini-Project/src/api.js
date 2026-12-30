const URL='http://localhost:8080/students';
export async function api(path='',method='GET',body){
  const r=await fetch(URL+path,{method,headers:{'Content-Type':'application/json'},body:body&&JSON.stringify(body)});
  if(!r.ok) throw new Error('Request failed: '+r.status);
  const t=await r.text(); return t?JSON.parse(t):null;
}
// Enable CORS in Spring Boot: @CrossOrigin("http://localhost:5173")
