import axios from 'axios'
import React, { Children, useState } from 'react'

function App() {

  const [data, setData] = useState([])

  const getData =async()=>{
   const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=10')

   setData(response.data)
   console.log(data[0].download_url)
  }

  return (
    <div className='p-10'>
      <button onClick={getData} className='bg-green-500 text-white p-4 px-4 py-2 rounded active:scale-90'>Get Data</button>
      <div className='bg-gray-500 p-5 mt-5'>
        {data.map(function(elem, idx){

        return <div key={idx} className='bg-white text-black flex items-center justify-between w-full px-5 py-6 rounded mb-3'>
      <img className='h-80' src={elem.download_url} alt="" />
      <h1>{elem.author}</h1>

        </div>
        })}
      </div>
    </div>
  )
}

export default App
