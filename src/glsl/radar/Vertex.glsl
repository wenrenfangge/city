varying vec2 v_position;
void main() {
    v_position = vec2(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}