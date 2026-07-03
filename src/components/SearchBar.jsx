import React from 'react'

const SearchBar = ({ search, setSearch }) => {

    return (
        <div>
            <div className='search-bar'>
                <input type="text" placeholder='Search employee...' value={search} 
                onChange={(e) => setSearch(e.target.value)} />
            </div>
        </div>
    )
}

export default SearchBar
