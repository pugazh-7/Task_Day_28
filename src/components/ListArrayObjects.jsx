const ListArrayObjects =()=>{
  const users = [
    { id: 1, name: "Ravi" },
    { id: 2, name: "Kumar" },
    { id: 3, name: "Sita" },
  ];

  return (
    <>
<div className=" bg-amber-600 p-5 text-center text-5xl">
        TASK 2
    </div>



    <div className="bg-amber-400 h-50 flex justify-center p-5 ">
      <h2>Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
      </div>
    </>
  );
}
export default ListArrayObjects;
