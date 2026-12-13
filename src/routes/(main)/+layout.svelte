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

    <div class="flex flex-row h-full">
        <Nav></Nav>

        <div id="content-container" class="m-16 ml-0 overflow-y-scroll scroll-auto">
            {@render children()}
        </div>
    </div>
</div>