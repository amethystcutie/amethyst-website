<script lang="ts">
    import {
        Bodies, Body,
        Composite,
        Engine, Events,
        Mouse,
        MouseConstraint,
        World
    } from "matter-js";
    import {kuromiState} from "#lib/kuromi.svelte.ts";
    import squeakSound from "#lib/assets/squeak.ogg"
    import {randomRange} from "#lib/util.ts";
    import kuromiImage from "#lib/assets/images/kuromi.png";

    const engine = Engine.create();

    let kuromi: HTMLDivElement;

    $effect(() => {
        if (!kuromi || !kuromiState.active) return;

        const squeak = new Audio(squeakSound);

        const width = kuromi.clientWidth
        const height = kuromi.clientHeight;

        engine.positionIterations = 8;
        engine.velocityIterations = 6;

        let scaleX = 1;
        let scaleY = 1;

        const body = Bodies.rectangle(300, 100, width, height, {
            chamfer: {radius: width / 4},
            friction: 0.05,
            frictionStatic: 0.1,
            frictionAir: 0.025,
            density: 0.002,
            restitution: 0.7,
            label: "kuromi"
        })

        let walls: any[] = [];

        const createWalls = () => {
            const wallThickness = 300;
            World.remove(engine.world, walls);
            const w = window.innerWidth;
            const h = window.innerHeight;

            const wallOpts = {
                isStatic: true,
                restitution: 0.7,
                friction: 0.5,
                label: "wall"
            }

            walls = [
                Bodies.rectangle(w / 2, -wallThickness / 2, w + wallThickness * 2, wallThickness, wallOpts),
                Bodies.rectangle(w / 2, h + wallThickness / 2, w + wallThickness * 2, wallThickness, wallOpts),
                Bodies.rectangle(-wallThickness / 2, h / 2, wallThickness, h + wallThickness * 2, wallOpts),
                Bodies.rectangle(w + wallThickness / 2, h / 2, wallThickness, h + wallThickness * 2, wallOpts)
            ];

            World.add(engine.world, walls);
        };

        createWalls();
        window.addEventListener("resize", createWalls);

        const mouse = Mouse.create(document.body);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {stiffness: 0.18, damping: 0.3}
        });

        mouse.element.removeEventListener("wheel", (mouse as any).mousewheel);
        mouse.element.removeEventListener("touchstart", mouse.mousedown);
        mouse.element.removeEventListener("touchmove", mouse.mousemove);
        mouse.element.removeEventListener("touchend", mouse.mouseup);

        kuromi.addEventListener("touchstart", (e: TouchEvent) => {
            (mouse as any).mousedown(e);
        }, {passive: false});


        kuromi.addEventListener("touchmove", (e: TouchEvent) => {
            (mouse as any).mousemove(e);
        }, {passive: false});


        kuromi.addEventListener("touchend", (e: TouchEvent) => {
            (mouse as any).mouseup(e);
        }, {passive: false});
        const unleashKuromi = () => {
            (mouseConstraint as any).body = null;
            mouseConstraint.constraint.bodyB = null;
        }

        window.addEventListener("blur", unleashKuromi);

        Composite.add(engine.world, [body, mouseConstraint])

        let frameId: number;
        const maxAngularSpeed = 0.25;

        Events.on(engine, "collisionStart", (event) => {
            if (!kuromiState.active) return;
            for (const pair of event.pairs) {
                if (
                    (pair.bodyA.label === "kuromi" && pair.bodyB.label === "wall") ||
                    (pair.bodyB.label === "kuromi" && pair.bodyA.label === "wall")
                ) {

                    unleashKuromi()

                    if (body.speed < 5) return;

                    const impact = Math.min(body.speed / 25, 0.45);
                    const normal = pair.collision.normal;

                    if (Math.abs(normal.x) > Math.abs(normal.y)) {
                        scaleX = 1 - impact;
                        scaleY = 1 + impact;
                    } else {
                        scaleX = 1 + impact;
                        scaleY = 1 - impact;
                    }

                    squeak.playbackRate = randomRange(0.75, 1.0);
                    squeak.currentTime = 0;
                    squeak.play();
                }

            }
        })

        function update() {
            Engine.update(engine, 1000 / 60);

            if (Math.abs(body.angularVelocity) > maxAngularSpeed) {
                Body.setAngularVelocity(
                    body, Math.sign(body.angularVelocity) * maxAngularSpeed
                )
            }

            const x = body.position.x - width / 2;
            const y = body.position.y - height / 2;

            kuromi.style.transform = `translate3d(${x}px, ${y}px, 0) rotateZ(${body.angle}rad)`;

            frameId = requestAnimationFrame(update);
        }

        frameId = requestAnimationFrame(update);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("resize", createWalls);
            Composite.remove(engine.world, [body, mouseConstraint, ...walls])
        };
    })
</script>

<div bind:this={kuromi}
     class:hidden={!kuromiState.active}
     class="z-20 fixed top-0 left-0 h-48 cursor-grab select-none will-change-transform translate-0 active:cursor-grabbing">
    <img src={kuromiImage} class="w-full h-full" alt="kuromi" draggable="false">
</div>
