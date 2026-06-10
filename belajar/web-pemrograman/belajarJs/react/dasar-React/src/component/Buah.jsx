import React from 'react'

const Buah = ({buah, rasa}) => {
  return (
    <div style={{
        width : "300px",
        height : "120px",
        border : "2px solid gray",
        borderRadius : "10px",
        padding : "10px"
    }}>
        <h2>ini buah {buah} </h2>
        <p>berwarna {rasa}</p>
    </div>
  )
}

export default Buah