import React from 'react'

const NoteList = ({noteList}) => {
  return (
<div className="grid grid-cols-3 gap-4 w-full h-full px-40  ">
  {noteList.map((item, index) => (
    <div key={index} className={`${item.color} h-20 flex items-center px-5 relative mt-6`}>
      <h2 className='absolute -top-6  font-bold'>Görev-{index}</h2>
      <p>{item.text}</p>
    </div>
  ))}
</div>
  )
}

export default NoteList
