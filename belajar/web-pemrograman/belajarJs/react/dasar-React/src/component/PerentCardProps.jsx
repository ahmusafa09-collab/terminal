import React from 'react'
import CardProps from './CardProps'

function PerentCardProps() {
  return (
    <div>
        <h1>Card PProfile</h1>
        <div style={{display : "flex"}}>
            <CardProps name={"musafa f 1"} born={"medan, 1 abad"}/>
            <CardProps name={"saya"} born={"di sana"}/>
            <CardProps name={"aku"} born={"disini"}/>
        </div>
    </div>
  )
}

export default PerentCardProps