<script lang="ts">
    import './layout.css';
    import favicon from '#lib/assets/favicon.svg';
    import Lights from "#lib/components/Lights.svelte";
    import Nav from "#lib/components/Nav.svelte";
    import Kuromi from "#lib/components/Kuromi.svelte";
    import {onNavigate} from "$app/navigation";

    let {children} = $props();

    onNavigate((navigation) => {
        if (!document.startViewTransition) return;

        return new Promise((resolve) => {
            document.startViewTransition(async () => {
                resolve();
                await navigation.complete;
            })
        });
    });
</script>

<svelte:head>
    <link rel="icon" href={favicon}/>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Lexend:wght@100..900&family=Cherry+Bomb+One&display=swap"
          rel="stylesheet">
</svelte:head>


<svelte:body></svelte:body>

<div class="h-full flex overflow-hidden">
    <div>
        <Kuromi></Kuromi>
    </div>

    <Lights></Lights>

    <div class="flex flex-row h-full w-full">

        <div class="flex -mr-8 w-full">
            <!--            Desktop nav -->
            <div class="portrait:hidden">
                <Nav></Nav>
            </div>

            <!--            Mobile nav -->
            <div class="not-portrait:hidden mr-8 flex-col items-end my-16 z-40">
                <div class="fixed p-4 h-full bottom-0 flex flex-col items-end justify-end">
                    <input id="mobile-nav-toggle" type="checkbox" class="peer sr-only">

                    <label
                            for="mobile-nav-toggle"
                            aria-label="Toggle navigation menu"
                            class="z-80 inline-flex flex-col justify-center gap-1.5 w-12 h-12 p-3 rounded-full backdrop-blur-xs shadow-md shadow-purple-300 ring-2 ring-stone-900 bg-stone-800/30 text-pink-200 cursor-pointer select-none"
                    >
                        <span class="block h-0.75 w-4 bg-pink-200 rounded-full"></span>
                        <span class="block h-0.75 w-6 bg-pink-300 rounded-full"></span>
                        <span class="block h-0.75 w-5 bg-purple-300 rounded-full"></span>
                    </label>

                    <label
                            for="mobile-nav-toggle"
                            aria-hidden="true"
                            class="hidden peer-checked:block fixed inset-0 z-30 backdrop-blur-md bg-black/50 cursor-pointer"
                    ></label>

                    <aside class="fixed inset-y-0 z-40 left-0 w-64 backdrop-blur-md bg-stone-800/50 border-r-3 -translate-x-full peer-checked:translate-x-0 transition-transform duration-200">
                        <Nav></Nav>
                    </aside>
                </div>
            </div>

            <div id="content-container"
                 class="portrait:pb-12 portrait:mr-4 portrait:pr-4 scrollbar-thumb-amber-200 pr-8 mr-8 scrollbar-track-transparent  m-16 ml-8 overflow-y-scroll scroll-auto w-full">
                {@render children()}
            </div>
        </div>
    </div>
</div>