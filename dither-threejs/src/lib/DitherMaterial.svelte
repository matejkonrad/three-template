<script>
    import { T } from "@threlte/core";
    import * as THREE from "three";
    import fragmentShader from "./shaders/dither/dither.frag?raw";
    import vertexShader from "./shaders/dither/dither.vert?raw";

    export let color = new THREE.Color(0.5, 0.5, 0.5);
    export let ditherType = 0;
    export let levels = 2;
    export let scale = 8;

    const uniforms = THREE.UniformsUtils.merge([
        THREE.UniformsLib.lights,
        {
            uColor: { value: color },
            uDitherType: { value: ditherType },
            uScale: { value: scale },
            uLevels: { value: levels },
        },
    ]);
</script>

<T.ShaderMaterial
    {fragmentShader}
    {vertexShader}
    {uniforms}
    color={new THREE.Color(0xffffff)}
    lights={true}
    oncreate={(ref) => {
        console.log("Shader program:", ref);
    }}
/>
