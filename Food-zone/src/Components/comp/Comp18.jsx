import React from 'react'

const CategoryItem18 = ({image,tittle}) => {
  return (
   
  <div className='flex items-center justify-center mt-3'>
   <div className='bg-white flex-col w-20 h-20  md:w-36 md:h-36 flex items-center justify-center rounded-2xl shadow-md shadow-gray-500'>
       <img className='px-5 mt-2' src={image} alt="" />
       <h3 className='md:text-xs text-[8px]  font-semibold text-center leading-tight line-clamp-2' >{tittle}</h3>
    </div>
  </div> 
  )
}

export default CategoryItem18