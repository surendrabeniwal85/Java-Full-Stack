import { useState } from 'react';

export default function App() 
{
  // let count = 0;
  const [count, setCount] = useState(0);

  // function increaseCount()
  // {
  //   count++;

  //   const para = document.querySelector('p');
  //   para.textContent = `Counter: ${count}`;

  //   const button = document.querySelector('button');
  //   button.textContent = `Increment: ${count}`;
  // }

  function increaseCount() 
  {
    setCount(count + 1);
  }

  function decreaseCount()
  {
    setCount(count - 1);
  }

  function resetCount()
  {
    setCount(0);
  }

  return(
    <>
      <p>Counter: {count}</p>
      <button onClick={increaseCount}>Increment</button>
      <br></br>
      <br></br>
      <button onClick={decreaseCount}>Decrement</button>
      <br></br>
      <br></br>
      <button onClick={resetCount}>Reset</button>
    </>
  )
}