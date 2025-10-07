<script>
    import { interactivity } from "@threlte/extras";
    import { T, useTask } from "@threlte/core";
    import { Spring } from "svelte/motion";
    import DitherMaterial from "./DitherMaterial.svelte";
    interactivity();

    const scale = new Spring(1);

    let rotation = 0;
    useTask((delta) => {
        rotation += delta * 1;
    });
</script>

<T.PerspectiveCamera
    makeDefault
    position={[0, -10, 0]}
    oncreate={(ref) => {
        ref.lookAt(0, 1, 0);
    }}
/>

<T.AmbientLight intensity={3} />

<T.DirectionalLight position={[10, 10, 0]} />

<T.Mesh
    rotation={[rotation, rotation, 0]}
    position.y={1}
    scale={scale.current}
    onpointerenter={() => {
        scale.target = 1.5;
    }}
    onpointerleave={() => {
        scale.target = 1;
    }}
>
    <T.BoxGeometry args={[3, 3, 3]} />
    <DitherMaterial />
</T.Mesh>
