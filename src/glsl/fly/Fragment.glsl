uniform vec3 u_color;

varying float v_opacity;

void main() {
    log(u_color);
    gl_FragColor = vec4(u_color, v_opacity);
}