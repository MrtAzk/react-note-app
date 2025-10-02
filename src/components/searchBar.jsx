const SearchBar = ({ searchValue, setSearchValue }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={searchValue} 
        onChange={(e) => setSearchValue(e.target.value)}
        className="w-100 p-5 bg-white text-black rounded-full"
      />
    </div>
  )
}

export default SearchBar
