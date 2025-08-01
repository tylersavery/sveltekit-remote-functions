<script lang="ts">
    import {
        createTask,
        getTasks,
        getTitle,
        removeTask,
        toggleTask,
    } from "./data.remote";
</script>

<svelte:boundary>
    <main
        class="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6"
    >
        <div class="w-full max-w-md space-y-6">
            <h1 class="text-3xl font-bold text-center text-pink-500">
                {await getTitle()}
            </h1>

            <form
                {...createTask.enhance(async ({ form, data, submit }) => {
                    try {
                        await submit();
                        form.reset();
                    } catch (e) {
                        console.log(e);
                    }
                })}
                class="flex items-center gap-2"
            >
                <input
                    class="flex-1 px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    name="name"
                    placeholder="Add a new task..."
                />
                <button
                    type="submit"
                    class="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-4 py-2 rounded"
                >
                    Add
                </button>
            </form>

            <ul class="space-y-3">
                {#each await getTasks() as { id, name, isComplete }}
                    {#key id}
                        <li
                            class="flex items-center justify-between bg-gray-800 px-4 py-3 rounded"
                        >
                            <div class="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={isComplete}
                                    onchange={() => toggleTask(id)}
                                    class="form-checkbox text-pink-500 rounded"
                                />
                                <span
                                    class:line-through={isComplete}
                                    class="text-lg"
                                >
                                    {name}
                                </span>
                            </div>
                            <button
                                onclick={() => removeTask(id)}
                                class="text-sm text-red-400 hover:text-red-500"
                            >
                                ✕
                            </button>
                        </li>
                    {/key}
                {/each}
            </ul>
        </div>
    </main>

    {#snippet pending()}
        <div class="flex min-h-screen w-full justify-center items-center">
            <p>loading...</p>
        </div>
    {/snippet}
</svelte:boundary>
