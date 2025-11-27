import React, { useEffect, useState } from 'react'
import './App.css'
import Data from "./data.json"
import Navbar from './components/navbar'
import Model from './components/model'

const initial_load=20;
const load_more=10;
const App = () => {

  // varaibles
  const [movies,setmovies]=useState([])
  const [input,setinput]=useState("")
  const [sorting,setsorting]=useState(null)
  const [model,setmodel]=useState(null)
  const [visiable,setvisiable]=useState(initial_load)
 
  

//  actions
  useEffect(()=>
  {
    setmovies(Data)
},[])

const limit_movies=movies.slice(0,visiable)
const filtered=limit_movies.filter((movie)=>movie.title.toLowerCase().includes(input.toLowerCase()))

if(sorting==="asen")
{
  filtered.sort((a,b)=>a.year-b.year)
}
else if(sorting==="desen")
{
  filtered.sort((a,b)=>b.year-a.year)
}

const showmore=()=>{
  setvisiable((prev)=>prev+load_more)
}
 
  return (
     <>
  <div className='container'>
    <Navbar input={input} setinput={setinput} sort={sorting} setsort={setsorting}/>
    <div className='movies-list'>
      {filtered.map((movie) => (
        <div className='movie' key={movie.id} onClick={()=>setmodel(movie)}>
          <img src={movie.poster} alt={movie.title} />
          <h2>{movie.title}</h2>
          <p>{movie.rating}</p>
        </div>

      ))}
    </div>
    {
      model&& (<Model movie={model} closemodel={()=>setmodel(null)}/>)

    }
    
    {
      visiable < movies.length &&(
        <div className='showmore'>
          <button className='showmore-btn' onClick={showmore}>Show More</button>
        </div>
      )
    }
  
   
  </div>
  
</>

  )
}

export default App
