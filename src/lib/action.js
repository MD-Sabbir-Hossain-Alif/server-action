import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";

export const createTask = async (fromData) => {
    'use server'
    // const title = fromData.get("title")
    // const description = fromData.get("description")
    // const status = fromData.get("status")
    // const priority = fromData.get("priority")
    // const dueDate = fromData.get("dueDate")

    // console.log(title)

    const newTask = Object.fromEntries(fromData.entries());
    console.log("all task data", newTask)
    const res = await postTask(newTask)
    if (res.ok) {
        revalidatePath('/tasks')
    }
    return res;
}