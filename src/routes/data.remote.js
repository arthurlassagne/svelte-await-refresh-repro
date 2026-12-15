import { form, query } from "$app/server";

let count = 0;

export const getCount = query("unchecked", async (id) => count);

export const getDouble = query(async () => count * 2);

export const increment = form("unchecked", async () => {
    count++;
});
