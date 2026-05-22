import React from 'react';

const Filter = ({ handleFilter }) => {
  return (
    <div className="filter">
      <button onClick={() => handleFilter('All')}>All</button>
      <button onClick={() => handleFilter('Active')}>Active</button>
      <button onClick={() => handleFilter('Inactive')}>Inactive</button>
    </div>
  );
};

export default Filter;
