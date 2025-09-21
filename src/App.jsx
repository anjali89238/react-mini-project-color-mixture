import { useState } from "react"


function App() {
   let color= JSON.parse(localStorage.getItem("color"))

 const [r,setR]=useState(color&&color.r?color.r:0);
  const [g,setG]=useState(color&&color.g?color.g:0);
   const [b,setB]=useState(color&&color.b?color.b:0);
console.log(r,g,b)
  
 let save=()=>{
localStorage.setItem("color", JSON.stringify({r,g,b}));

 }
  return (
    <>
    <h1> color mixture</h1>
    <div style={{width:"200px", height:"200px",backgroundColor: 'rgb(' +r+','+g+','+b+')'  }}>

    </div>
    <input type="range" min={0} max={255} onChange={(event)=>setR(event.target.value)} value={r}/><br />
    <input type="range" min={0} max={255} onChange={(event)=>setG(event.target.value)} value={g} /><br />

    <input type="range" min={0} max={255} onChange={(event)=>setB(event.target.value)} value={b} /> <br />
<button onClick={save}> save color</button>
    </>
  )
}

export default App
