varying vec2 v_position;
precision mediump float;

uniform float u_radius;
uniform vec3 u_color;
uniform float u_time;
void main() {
    float angle = atan(v_position.x, v_position.y);
    float new_angle = mod(angle + u_time, 3.1415926 * 2.0);
    // 计算距离
    float distance = distance(vec2(0.0, 0.0), v_position);
    // 外层圆环宽度
    float borderWidth = 2.0;

    float f_opacity = 0.0;
    //在圆环上
    if(distance > u_radius - borderWidth) {
        f_opacity = 1.0;
    }
    // 雷达扫描显示
    if(distance < u_radius - borderWidth) {
        f_opacity = 1.0 - new_angle;
    }
    if(distance > u_radius) {
        f_opacity = 0.0;
    }

    gl_FragColor = vec4(u_color, f_opacity);
}