<script lang="ts">
    import {setKuromiActive, kuromiState} from "#lib/kuromi.svelte.ts";

    type Link = { name: string, route: string }

    const links: Link[] = [
        { name: "Home", route: "/" },
        { name: "About", route: "/about" },
        { name: "Games", route: "/games" },
        { name: "Videos", route: "/videos" },
        { name: "Gallery", route: "/gallery" },
    ]
</script>

<div class="h-full p-8 py-16 flex">
    <nav class="flex flex-col h-full items-end">
        <ul class="p-8">
            <li></li>
        </ul>

        <label class="mt-auto self-end relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
            <input type="checkbox" class="sr-only peer" checked={kuromiState.active} onchange={(e) => setKuromiActive(e.currentTarget.checked)} />
            <div class="w-12 h-7 bg-stone-800 rounded-full peer peer-checked:bg-violet-400 transition-colors duration-200"></div>
            <span class="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
            <span class="font-cute text-pink-300 text-shadow-sm">Kuromi</span>
        </label>
    </nav>
</div>

<style lang="scss">

</style>