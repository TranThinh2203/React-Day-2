import './App.css';
import Display from './component/display';
import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1);
  };
  return (
    <div className="App">
      <h1>Ứng dụng Đếm số</h1>
      
      <Display count={count} />

      <div>
        <button onClick={handleIncrement}>Tăng count (+)</button>
        <button onClick={handleDecrement}>Giảm count (-)</button>
      </div>
    </div>
  );
}

export default App;
