/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-24 23:45:44
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-26 21:31:47
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/cylinder.ts
 * @Description: cylinder
 */
import type { UniformsValue } from '@/enter/city'
import {
  Color,
  CylinderGeometry,
  DoubleSide,
  Mesh,
  ShaderMaterial,
  type Scene,
  type Vector3Like
} from 'three'
import Vertex from '@/glsl/wall/Vertex.glsl'
import Fragment from '@/glsl/wall/Fragment.glsl'

export interface CylinderOptionsPositionType {
  x: number
  y: number
  z: number
}
export interface CylinderOptionsType {
  radius: number
  height: number
  open: boolean
  opacity: number
  color: string
  position: CylinderOptionsPositionType
  speed: number
}
export class Cylinder {
  scene: Scene
  time: UniformsValue
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time
  }
  createCylinder(options: CylinderOptionsType) {
    const geometry = new CylinderGeometry(
      options.radius,
      options.radius,
      options.height,
      32,
      1,
      options.open
    )
    geometry.translate(0, (options.height as number) / 2, 0)
    const material = new ShaderMaterial({
      uniforms: {
        u_color: { value: new Color(options.color) },
        u_height: { value: options.height },
        u_opacity: { value: options.opacity },
        u_time: this.time,
        u_speed: { value: options.speed }
      },
      side: DoubleSide,
      depthTest: false,
      transparent: true,
      vertexShader: Vertex,
      fragmentShader: Fragment
    })
    const mesh = new Mesh(geometry, material)
    mesh.position.copy(options.position as Vector3Like)
    this.scene.add(mesh)
  }
}
