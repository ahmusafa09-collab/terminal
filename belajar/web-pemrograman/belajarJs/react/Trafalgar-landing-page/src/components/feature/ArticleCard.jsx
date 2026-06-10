import React from 'react'
import { ScreenCountainer } from '../shared/ScreenCountainer'

const ArticleCard = () => {

    const dataArticle = [
        {
            img : "/public/image/Disease detection, check up in the laboratory.png",
            title : "Disease detection, check up in the laboratory",
            para : "In this case, the role of the health laboratory is very important to doa disease detection..."
        },
         {
            img : "/public/image/Disease detection, check up in the laboratory.png",
            title : "Disease detection, check up in the laboratory",
            para : "In this case, the role of the health laboratory is very important to doa disease detection..."
        },
         {
            img : "/public/image/Disease detection, check up in the laboratory.png",
            title : "Disease detection, check up in the laboratory",
            para : "In this case, the role of the health laboratory is very important to doa disease detection..."
        },
        

    ]

  return (
    <ScreenCountainer className='flex flex-col items-center'>
        <h1 className='font-bold text-3xl'>
            Check out our latest article
        </h1>
        <span className='w-14 h-1 rounded-md bg-black block mt-3 mb-10'></span>
        <div className='flex flex-col items-start justify-center'>
            {
            dataArticle.map((data) => (
                <div className='flex flex-col items-start justify-center'>
                    <img src={data.img} alt="" />
                    <h1>{data.title}</h1>
                    <p>{data.para}</p>
                    <link rel="stylesheet" href="" />
                </div>
            )) 
            }
        </div>

    </ScreenCountainer>
  )
}

export default ArticleCard