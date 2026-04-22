import AddTask from "@/components/AddTask";
import TaskCard from "@/components/TaskCard";
import { createTask } from "@/lib/action";
import { getTasks } from "@/lib/tasks";
import React from "react";

const TasksPage = async () => {
    const tasks = await getTasks();
    // console.log(tasks);
    return (
        <div className="container mx-auto px-10">
            <h2 className="my-5 text-center text-3xl">
                Tasks Page: {tasks.length}
            </h2>
            <AddTask createTask={createTask}></AddTask>
            <div className="grid grid-cols-3 gap-6 pt-10">
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task}></TaskCard>
                ))}
            </div>
        </div>
    );
};

export default TasksPage;
