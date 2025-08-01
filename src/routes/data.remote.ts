import { command, form, prerender, query } from "$app/server";
import { db } from "$lib/server/db";
import { task } from "$lib/server/db/schema";
import { error } from "@sveltejs/kit";
import { eq } from "drizzle-orm";


export const getTasks = query(async () => {

    return await db.select().from(task).orderBy(task.id);
});


export const createTask = form(async (data) => {

    const name = data.get('name');

    if (typeof name !== "string") {
        error(400, "Name is required");
    }

    await db.insert(task).values({
        name: name
    });


})

export const toggleTask = command('unchecked', async (id: number) => {

    const [item] = await db.select().from(task).where(eq(task.id, Number(id)))

    if (item) {
        await db.update(task).set({ isComplete: !item.isComplete }).where(eq(task.id, Number(id)));
    }
});

export const removeTask = command('unchecked', async (id: number) => {

    await db.delete(task).where(eq(task.id, Number(id)));
});


export const getTitle = prerender(async () => {

    return "My Tasks!!!";
})