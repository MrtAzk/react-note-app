import React, { useState } from 'react'

const colors = ['bg-pink-500', 'bg-purple-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];



const NoteInput = ({ setNoteValue,addNote,noteValue}) => {
  const [selectedColor, setSelectedColor] = useState(0);

  const selectColor = (index) => {

    setSelectedColor(index)
    setNoteValue(lastValues => ({ ...lastValues, color: colors[index] }))

  }

  return (
    <div className='bg-white w-200 p-4 rounded shadow-md h-70 flex flex-col'>
      {/* Input */}
      <input
        type="text"
        placeholder='Enter your note here...'
        value={noteValue.text}
        className='w-full p-2 mb-4 mt-3 text-black focus:outline-none'
        onChange={(e) => setNoteValue({ text: e.target.value, color: colors[selectedColor] })}
      />

      {/* Renkler ve Add buton */}
      <div className='flex justify-between items-center mt-auto'>
        {/* Renk daireleri */}
        <div className='flex gap-2'>
          {colors.map((color, index) => (
            <div key={index}
              className={`w-8 h-8 rounded-full cursor-pointer ${color} ${selectedColor === index ? "border-2" : ""}`}
              onClick={() => selectColor(index)}
            ></div>
          ))}
        </div>

        {/* Add buton */}
        <button
          className="bg-green-500 text-white px-10 py-3 rounded-full
          hover:bg-green-600  hover:outline-4 hover:outline-amber-300
          transition-all duration-200 linear"
          onClick={()=>addNote()}
          >
          ADD
        </button>
      </div>
    </div>
  )
}

export default NoteInput
