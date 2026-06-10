import React, { useState } from "react";
import Perents from "./components/Perent"

function App(){
  
  
//hooks react useState

  const [count, setCount] = useState(0)

  function tambah(){
    setCount(prev => prev + 1)
  }

  function kurang(){
    setCount(prev => prev - 1)
  }

  if (useState){}


  return(
    <main className="w-screen h-screen bg-indigo-500 flex items-center justify-center">
      
      <div className="w-[500px] h-[300px] bg-white flex flex-col items-center justify-center rounded-md gap-5">
        <Perents/>
          <h1 className="text-2xl font-semibold">Papan Skor</h1>
          <h1 className="text-6xl font-semibold  text-gray-300">{count}</h1>
          <div className="flex gap-5">
            <button onClick={tambah} className=" w-[70px] h-[30px] bg-green-400 text-white rounded-md hover: cursor-pointer hover:bg-green-300">Tambah</button>
            <button onClick={() => setCount(prev => prev - 1)} className="w-[70px] h-[30px] bg-red-400 text-white rounded-md hover: cursor-pointer hover:bg-red-300">Kurang</button>
           
          </div>
      </div>
      
    </main>
  )
  
}



export default App