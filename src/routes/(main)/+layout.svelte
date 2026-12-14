<script lang="ts">
	import './layout.css';
    import favicon from '#lib/assets/favicon.svg';
    import Lights from "#lib/components/Lights.svelte";
    import Nav from "#lib/components/Nav.svelte";
    import Kuromi from "#lib/components/Kuromi.svelte";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Lexend:wght@100..900&family=Cherry+Bomb+One&display=swap" rel="stylesheet">
</svelte:head>


<svelte:body></svelte:body>

<div class="h-full flex overflow-hidden">
    <div>
        <Kuromi></Kuromi>
    </div>

    <Lights></Lights>

    <div class="flex flex-row h-full w-full">

        <div class="flex -mr-8">
            <Nav></Nav>
        </div>

        <div id="content-container" class="scrollbar-thumb-amber-200 pr-8 mr-8 scrollbar-track-transparent  m-16 ml-8 overflow-y-scroll scroll-auto w-full">
            {@render children()}
        </div>
    </div>
</div>