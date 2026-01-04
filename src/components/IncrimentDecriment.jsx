import { useState } from "react";

const IncrementDecrement = () => {
  const [count, setCount] = useState(0);

  return (
    <>


    <div className=" bg-amber-600 p-5 text-center text-5xl">
        TASK 1
    </div>
      <div className="bg-amber-400 h-50 flex justify-center p-5 ">
        <h2>Counter: {count}</h2>

        <button className=" p-2" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button className=" p-2" onClick={() => setCount(count - 1)}>
          Decrement
        </button>
        <button className=" p-2" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
      
    </>
  );
};
export default IncrementDecrement;
