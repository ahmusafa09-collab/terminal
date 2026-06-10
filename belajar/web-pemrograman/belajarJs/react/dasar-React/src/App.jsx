import React, { useState } from 'react'
import CardProps from './component/CardProps'
import Buah from './component/Buah'
import PerentCardProps from './component/PerentCardProps'

export const App = () => {
  const [teksRemove, setTeksRemove] = useState(false)


  const listMakanan = ["ayam goreng", "ayam bakar", "ayam geprek", "ayam sayur", "ayam tok"]
// 
  const listMakananObject = [
    {
      id: 1,
      namaMakanan : "ayam goreng"
    },
    {id: 2,
      namaMakanan : "ayam bakar"
    },
    {id: 3,
      namaMakanan : "ayam kecap"
    },
    {id: 4,
      namaMakanan : "ayam goreng"
    }
  ]

  function togle() {
    return setTeksRemove(e => !e)
  }
  return (
    <div>
      <h3>List Makanan</h3>
      <ul>
        {
          listMakanan.map((data, index) => (
            <li key={index}>{data}</li>
          ))
        }
        
      </ul>

      <br /><br />
        {
          teksRemove === true && (
            <>
            <h3>List Makanan 2</h3>
            <ul>
              {
                listMakananObject.map((data) => (
                  <li key={data.id}>
                    {data.namaMakanan}</li>
                ))
              }
            </ul>
        </>
          )
        }
      

      <br /><br />

        <div>
          <button onClick={togle}>
            
            {
              teksRemove ? "hilangkan list" : "munculkan list "
            }
          </button>
        </div>

    </div>
  )
}

export default App