<script lang="ts">
    import {setKuromiActive, kuromiState} from "#lib/kuromi.svelte.ts";
    import { page } from "$app/state";

    type Link = { name: string, route: string }

    const links: Link[] = [
        { name: "Home", route: "/" },
        { name: "About", route: "/about" },
        { name: "Games", route: "/games" },
        { name: "Videos", route: "/videos" },
        { name: "Gallery", route: "/gallery" },
    ]

    const isActive = (route: string, pathname: string): boolean => {
        if (route === "/") return pathname === "/";
        return pathname === route || pathname.startsWith(`${route}/`);
    }
</script>

<div class="h-full p-8 -mr-16 flex">
    <nav aria-label="Main navigation" class="p-8 flex flex-col h-full min-w-48 items-start">
        <ul class="pt-8">
            {#each links as link}
                {@const active = isActive(link.route, page.url.pathname)}
                <li>
                    <a
                        href={link.route}
                        aria-label={link.name}
                        aria-current={active ? "page" : undefined}
                        class={["text-lg transition-colors duration-150",
                        active
                            ? "font-bold text-pink-300 underline underline-offset-4"
                            : "text-stone-300 hover:text-white"]}
                    >
                        {link.name}
                    </a>
                </li>
            {/each}
        </ul>

        <label class="mt-auto relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
            <input type="checkbox" class="sr-only peer" checked={kuromiState.active} onchange={(e) => setKuromiActive(e.currentTarget.checked)} />
            <div class="w-12 h-7 bg-stone-800 rounded-full peer peer-checked:bg-violet-400 transition-colors duration-200"></div>
            <span class="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
            <span class="font-cute text-pink-300 text-shadow-sm">Kuromi</span>
        </label>
    </nav>
</div>

<style lang="scss">

</style>