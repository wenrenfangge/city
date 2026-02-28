/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-24 23:45:44
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-25 14:35:17
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/cylinder.ts
 * @Description: cylinder
 */
import type { UniformsValue } from '@/enter/city'
import {
  Color,
  DoubleSide,
  Mesh,
  ShaderMaterial,
  SphereGeometry,
  type Scene,
  type Vector3Like
} from 'three'
import Vertex from '@/glsl/wall/Vertex.glsl'
import Fragment from '@/glsl/wall/Fragment.glsl'
import { ColorEnum } from '@/config'

export interface CylinderOptionsPositionType {
  x: number
  y: number
  z: number
}
export interface CylinderOptionsType {
  radius: number
  height: number
  //   open: boolean
  opacity: number
  color: string
  position: CylinderOptionsPositionType
  speed: number
}
export class Ball {
  scene: Scene
  time: UniformsValue
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time

    this.createSphere({
      radius: 50,
      height: 60,
      opacity: 0.6,
      color: ColorEnum.BALL_COLOR,
      position: {
        x: 300,
        y: 0,
        z: -200
      },
      speed: 5.0
    })
  }
  createSphere(options: CylinderOptionsType) {
    const geometry = new SphereGeometry(
      options.radius,
      32,
      32,
      Math.PI / 2,
      Math.PI * 2,
      0,
      Math.PI / 2
    )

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
