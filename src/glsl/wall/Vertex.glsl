uniform float u_time;
uniform float u_height;
uniform float u_speed;

varying float v_opacity;

void main() {
    vec3 v_position = position * mod(u_time / u_speed, 1.0);
    v_opacity = mix(1.0, 0.0, position.y / u_height);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(v_position, 1.0);
}