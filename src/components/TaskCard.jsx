export function TaskCard({ task,onDelete }) {
  return (
      <div className="w-150 min-h[250px] bg-[#ffffff] shadow-2xl rounded-3xl">
        <h1 className="text-[20px] font-bold pt-5 px-7 pb-2">ID: {task.id.slice(0,8)}</h1>
        <div>
          <p className="font-semibold text-center wrap-break-words text-[25px] pt-2 p-5">{task.text}</p>
        </div>
        <div className="flex justify-center gap-5 pb-5">
          <button className="bg-[#fb4b4b] text-white font-bold py-1 px-5 rounded-2xl cursor-pointer" onClick={() => {onDelete(task.id)}}>Delete</button>
          <button className="bg-[#78f268] text-white font-bold py-1 px-5 rounded-2xl cursor-pointer">Done</button>
        </div>
      </div>
  );
} 