/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-23 11:44:16
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-23 22:11:07
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/radar.ts
 * @Description: 雷达
 */
import type { UniformsValue } from '@/enter/city'
import { Color, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, type Scene } from 'three'
import Vertex from '@/glsl/radar/Vertex.glsl'
import Fragment from '@/glsl/radar/Fragment.glsl'
import { ColorEnum } from '@/config'

export class Radar {
  scene: Scene
  time: UniformsValue
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time

    this.init()
  }

  init() {
    const radius = 50
    const geometry = new PlaneGeometry(radius * 2, radius * 2, 1, 1)
    const material = new ShaderMaterial({
      uniforms: {
        u_time: this.time,
        u_color: { value: new Color(ColorEnum.RADAR_COLOR) },
        u_radius: { value: radius }
      },
      transparent: true,
      side: DoubleSide,
      vertexShader: Vertex,
      fragmentShader: Fragment
    })

    const mesh = new Mesh(geometry, material)
    mesh.position.set(300, 0, 0)
    mesh.rotateX(-Math.PI / 2)
    this.scene.add(mesh)
  }
}
