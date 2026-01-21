import { useState } from 'react'
import './App.css'
import Button from "./components/Button.jsx"

function App() {
  
   const colors = [
  { name: "red", hex: "#FF0000" },
  { name: "green", hex: "#00FF00" },
  { name: "blue", hex: "#0000FF" },
  { name: "yellow", hex: "#FFFF00" },
  { name: "orange", hex: "#FFA500" },
  { name: "purple", hex: "#800080" },
  { name: "pink", hex: "#FFC0CB" },
  { name: "brown", hex: "#A52A2A" },
  { name: "black", hex: "#000000" },
  { name: "white", hex: "#FFFFFF" },
  { name: "gray", hex: "#808080" },
  { name: "cyan", hex: "#00FFFF" },
  { name: "magenta", hex: "#FF00FF" },
  { name: "teal", hex: "#008080" },
  { name: "navy", hex: "#000080" }
]; 
let [selectedcolor, setselectedcolor] = useState(colors[0].hex)


  let Colorchange = (data)=>{
       setselectedcolor(data) ;
  }

  return (
    
    <div className='min-h-screen p-5 ' style={{backgroundColor: selectedcolor}}>
      <div className='bg-gray-100  p-3 rounded shadow ' >
        {
          colors.map((color)=>{
          return <Button key={color.hex} Colorchange={Colorchange} color={color}></Button>
          })
        }
       
      </div>

    </div>
       
    
  )
}

export default App
