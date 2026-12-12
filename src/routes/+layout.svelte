<script lang="ts">
	import './layout.css';
    import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
    import Lights from "#lib/components/Lights.svelte";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Lexend:wght@100..900&display=swap" rel="stylesheet">
</svelte:head>


<svelte:body></svelte:body>

<div>
    <Lights></Lights>

    <div id="content-container" class="m-16">
        {@render children()}
    </div>
</div>