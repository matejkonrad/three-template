<script>
    import { interactivity } from "@threlte/extras";
    import { T, useTask } from "@threlte/core";
    import { Spring } from "svelte/motion";
    import * as THREE from "three";
    import DitherMaterial from "./DitherMaterial.svelte";
    import { Plane } from "three";
    interactivity();

    const scale = new Spring(1);

    let rotation = 0;
    useTask((delta) => {
        rotation += delta * 1;
    });
</script>

<T.PerspectiveCamera
    makeDefault
    position={[10, 15, 10]}
    fov={45}
    near={0.1}
    far={1000}
    oncreate={(ref) => {
        ref.lookAt(0, 0, 0);
    }}
/>
<T.AmbientLight />

<!-- <T.DirectionalLight
    position={[3, -5, 1]}
    intensity={0.5}
    lookAt={[0, 1.5, 0]}
/> -->
<T.DirectionalLight position={[2, 2, 3]} lookAt={[0, 1.5, 0]} />

<T.Mesh
    rotation={[0, rotation, 0]}
    position.y={1.5}
    scale={scale.current}
    onpointerenter={() => {
        scale.target = 1.5;
    }}
    onpointerleave={() => {
        scale.target = 1;
    }}
>
    <T.BoxGeometry args={[3, 3, 3]} />
    <DitherMaterial ditherType={0} levels={3} scale={12} />
</T.Mesh>
<T.Mesh rotation={[-Math.PI / 2, 0, 0]} position.y={-10} position.x={0}>
    <T.PlaneGeometry args={[100, 100]} />
    <DitherMaterial
        color={new THREE.Color(1.0, 1.0, 1.0)}
        ditherType={0}
        scale={22}
        levels={2}
    />
</T.Mesh>
