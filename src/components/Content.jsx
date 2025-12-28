import { TaskCard } from "./TaskCard";

export function Content({ tasks, onDeleteTask }) {
  return(
    <section className="p-5">
      <div className="max-w-350 mx-auto grid grid-cols-2 place-items-center gap-10 pt-10 max-[1300px]:grid-cols-1">
        {tasks.map((task) => {
            return(
              <TaskCard key={task.id} task={task} onDelete={onDeleteTask}/>
            );
          })}
      </div>
    </section>
  );
}