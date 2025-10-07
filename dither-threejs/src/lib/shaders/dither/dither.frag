varying vec3 vNormal;

uniform vec3 uColor;
uniform int uDitherType;
uniform float uLevels;
uniform float uScale;

struct DirectionalLight {
    vec3 direction;
    vec3 color;
};
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];

float bayer4x4(vec2 pos) {
    vec2 wrapped = mod(pos, 4.0);
    int x = int(wrapped.x);
    int y = int(wrapped.y);
    int pattern = (x & 1) + ((x >> 1) & 1) + ((y & 1) << 1) + ((y >> 1) << 2);
    return float(pattern) / 16.0;
}

float bayer8x8(vec2 pos) {
    vec2 wrapped = mod(pos, 8.0);
    int x = int(wrapped.x);
    int y = int(wrapped.y);
    int pattern = (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1) + ((y & 1) << 1) + ((y >> 1) & 1) + ((y >> 2) & 1) + ((y >> 3) & 1) + ((y >> 4) & 1);
    return float(pattern) / 64.0;
}

float bayer16x16(vec2 pos) {
    vec2 wrapped = mod(pos, 16.0);
    int x = int(wrapped.x);
    int y = int(wrapped.y);
    int pattern = (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1) + ((x >> 3) & 1) + ((y & 1) << 1) + ((y >> 1) & 1) + ((y >> 2) & 1) + ((y >> 3) & 1) + ((y >> 4) & 1) + ((y >> 5) & 1) + ((y >> 6) & 1) + ((y >> 7) & 1) + ((y >> 8) & 1) + ((y >> 9) & 1) + ((y >> 10) & 1) + ((y >> 11) & 1);
    return float(pattern) / 256.0;
}

float bayer32x32(vec2 pos) {
    vec2 wrapped = mod(pos, 32.0);
    int x = int(wrapped.x);
    int y = int(wrapped.y);
    int pattern = (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1) + ((x >> 3) & 1) + ((x >> 4) & 1) + ((x >> 5) & 1) + ((x >> 6) & 1) + ((x >> 7) & 1) + ((y & 1) << 1) + ((y >> 1) & 1) + ((y >> 2) & 1) + ((y >> 3) & 1) + ((y >> 4) & 1) + ((y >> 5) & 1) + ((y >> 6) & 1) + ((y >> 7) & 1) + ((y >> 8) & 1) + ((y >> 9) & 1) + ((y >> 10) & 1) + ((y >> 11) & 1) + ((y >> 12) & 1) + ((y >> 13) & 1) + ((y >> 14) & 1) + ((y >> 15) & 1);
    return float(pattern) / 1024.0;
}

float bayer64x64(vec2 pos) {
    vec2 wrapped = mod(pos, 64.0);
    int x = int(wrapped.x);
    int y = int(wrapped.y);
    int pattern = (x & 1) + ((x >> 1) & 1) + ((x >> 2) & 1) + ((x >> 3) & 1) + ((x >> 4) & 1) + ((x >> 5) & 1) + ((x >> 6) & 1) + ((x >> 7) & 1) + ((y & 1) << 1) + ((y >> 1) & 1) + ((y >> 2) & 1) + ((y >> 3) & 1) + ((y >> 4) & 1) + ((y >> 5) & 1) + ((y >> 6) & 1) + ((y >> 7) & 1) + ((y >> 8) & 1) + ((y >> 9) & 1) + ((y >> 10) & 1) + ((y >> 11) & 1) + ((y >> 12) & 1) + ((y >> 13) & 1) + ((y >> 14) & 1) + ((y >> 15) & 1);
    return float(pattern) / 1024.0;
}
void main() {
    float scale = uScale;
    vec2 scaledCoord = gl_FragCoord.xy / scale;

    // Calculate lighting from Three.js lights
    vec3 lighting = vec3(0.1); // Ambient
    for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
        float diff = max(dot(normalize(vNormal), directionalLights[i].direction), 0.0);
        lighting += directionalLights[i].color * diff * 0.6;
    }

    vec3 color = uColor * lighting;

    float levels = uLevels;
    if (uDitherType == 0) {
        float dither = bayer4x4(scaledCoord);
        color = floor(color * levels + dither) / levels;
    } else if (uDitherType == 1) {
        float dither = bayer8x8(scaledCoord);
        color = floor(color * levels + dither) / levels;
    } else if (uDitherType == 2) {
        float dither = bayer16x16(scaledCoord);
        color = floor(color * levels + dither) / levels;
    } else if (uDitherType == 3) {
        float dither = bayer32x32(scaledCoord);
        color = floor(color * levels + dither) / levels;
    } else if (uDitherType == 4) {
        float dither = bayer64x64(scaledCoord);
        color = floor(color * levels + dither) / levels;
    }

    gl_FragColor = vec4(color, 1.0);
}
