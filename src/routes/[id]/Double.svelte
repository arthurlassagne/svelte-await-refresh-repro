<script>
    import { getDouble } from "../data.remote.js";

    const double = $derived(await getDouble());
</script>

<p>double: <span data-testid="double">{double}</span></p>
