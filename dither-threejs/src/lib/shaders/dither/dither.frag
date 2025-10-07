varying vec3 vNormal;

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

void main() {
    // Scale down the coordinate to make pattern bigger
    float scale = 16.0; // Each cell in the 4x4 pattern becomes 8x8 pixels
    vec2 scaledCoord = gl_FragCoord.xy / scale;

    vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
    float diff = max(dot(normalize(vNormal), lightDir), 0.0);
    vec3 lighting = vec3(0.1) + vec3(0.6) * diff;

    vec3 color = vec3(0.5, 0.5, 0.5) * lighting;

    float levels = 6.0;
    float dither = bayer4x4(scaledCoord);
    color = floor(color * levels + dither) / levels;

    gl_FragColor = vec4(color, 1.0);
}
