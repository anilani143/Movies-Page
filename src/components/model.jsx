import React from 'react'

const model = ({movie,closemodel}) => {
    if(!movie) return null;
  return (
    <div className='model' onClick={closemodel}>
       <div className='model-content' >
         <img src={movie.poster} alt={movie.title}/>

         <div className='model-info'>
            <h2>{movie.title} {movie.year}</h2>
            <p>Rating: {movie.rating}</p>
            <p>{movie.overview}</p>
            <button className='model-info-btn'>Watch Trailer</button>

         </div>
         
         <div><button className='close-btn' onClick={closemodel}>X</button></div>
       </div>
       

    </div>
  )
}

export default model
