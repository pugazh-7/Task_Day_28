import { useState } from "react";

const LikeButton =()=>{
  const [likes, setLikes] = useState(0);

  return (
    <>
<div className=" bg-amber-600 p-5 text-center text-5xl">
        TASK 4
    </div>






    <div  className="bg-amber-400 h-50 flex justify-center p-5  ">
      <h2>Likes: {likes}</h2>
      <button onClick={() => setLikes(likes + 1)}>Like 👍</button>
      </div>
    </>
  );
}
export default LikeButton;
