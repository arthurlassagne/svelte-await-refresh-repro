<script>
    import { page } from "$app/state";
    import { getCount, increment } from "../data.remote.js";
    import Double from "./Double.svelte";

    const id = $derived(page.params.id);
    const count = $derived(getCount(id));
</script>

<p>{"{#await}"}: <span data-testid="await">{#await count then value}{value}{/await}</span></p>
<p>.current: <span data-testid="current">{count.current}</span></p>

<Double />

<form {...increment}>
    <button data-testid="increment">increment</button>
</form>
