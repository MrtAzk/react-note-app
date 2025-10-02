import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchBar from './components/searchBar'
import NoteInput from './components/noteInput'
import NoteList from './components/noteList'

function App() {

  const [noteValue,setNoteValue]=useState([]);
  const [noteList,setNoteList]=useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [filtredList, setFiltredList] = useState([]);

  

  const addNote=()=>{
    setNoteList([...noteList,noteValue])
    setNoteValue({ text: "", color: "bg-pink-500" });
  }

  //filtreleme fonkiyonu
  useEffect(() => {
  if (searchValue === "") {
    setFiltredList(noteList); 
  } else {
    setFiltredList(
      noteList.filter(note =>
        note.text.toLowerCase().includes(searchValue.toLowerCase())
      )
    );
  }
}, [searchValue, noteList]);



  return (
   <div className='flex flex-col items-center justify-center bg-amber-200 min-h-screen gap-3'>
    <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} />
    <NoteInput setNoteValue={setNoteValue} addNote={addNote} noteValue={noteValue} />
    <NoteList noteList={filtredList}/>
   </div>
  )
}

export default App
