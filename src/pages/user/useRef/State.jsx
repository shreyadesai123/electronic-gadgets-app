import React, { useEffect, useRef, useState } from 'react'

function State() {
    // const [count, setCount] = useState(0);
    // const [renderCount, setRenderCount] = useState(0);
    // useEffect(() => {
    //     setRenderCount(prevRenderCount => prevRenderCount + 1)
    // },[]);
    // function incrementCount() {
    //     setCount(prevCount => prevCount + 1)
    // }
    // return (
    //     <div className='my-5 py-5 text-center bg-dark d-flex flex-column align-items-center'>
    //         <div className="btn btn-outline-light my-2">
    //             {count}
    //             <h5>Render count: {renderCount} </h5>
    //         </div>
    //         <button
    //             onClick={incrementCount}
    //             className="btn btn-outline-light my-2">
    //             Count + 1
    //         </button>
    //     </div>
    // )

    const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <div className='container my-5'>
      <p>Type in the input field:</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h1>Render Count: {count.current}</h1>
    </div>

  )
}

export default State