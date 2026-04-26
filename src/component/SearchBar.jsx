import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput('');
    }
  };

  return (
    <form className='search-bar' onSubmit={handleSubmit}>
      <input
        type='text'
        className='search-input'
        placeholder='도시명을 입력하세요 (예: Busan)'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type='submit' className='search-btn'>
        검색
      </button>
    </form>
  );
};

export default SearchBar;
