import { useState } from "react";

const LoginLoginOut =()=>{
  const [login, setLogin] = useState(false);

  return (
    <>
    
    <div className=" bg-amber-600 p-5 text-center text-5xl">
        TASK 3
    </div>


        <div  className="bg-amber-400 h-50 flex justify-center  "> 
      <h2 className=" p-5">{login ? "Logged In" : "Logged Out"}</h2>
      <button  className="  gap-10  text-white  " onClick={() => setLogin(!login)}>
        {login ? "Logout" : "Login"}
      </button>
      </div> 
      
    </>
  );
}
export default LoginLoginOut;
