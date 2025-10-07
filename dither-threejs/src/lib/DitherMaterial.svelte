<script>
    import { T } from "@threlte/core";
    import * as THREE from "three";
    import fragmentShader from "./shaders/dither/dither.frag?raw";
    import vertexShader from "./shaders/dither/dither.vert?raw";

    const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.lights]);
</script>

<T.ShaderMaterial
    {fragmentShader}
    {vertexShader}
    {uniforms}
    lights={true}
    oncreate={(ref) => {
        console.log("Shader program:", ref);
    }}
/>
