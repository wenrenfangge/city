/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-25 14:36:12
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-25 19:02:24
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/cone.ts
 * @Description: cone
 */
import type { UniformsValue } from '@/enter/city'
import { Color, ConeGeometry, Mesh, ShaderMaterial, type Scene, type Vector3Like } from 'three'
import Vertex from '@/glsl/cone/Vertex.glsl'
import Fragment from '@/glsl/cone/Fragment.glsl'
import { ColorEnum } from '@/config'

export interface ConeOptionsPositionType {
  x: number
  y: number
  z: number
}
export interface ConeOptionsType {
  height?: number
  opacity: number
  color: string
  position: ConeOptionsPositionType
  top?: UniformsValue
}
export class Cone {
  scene: Scene
  top: UniformsValue
  height: UniformsValue
  constructor(scene: Scene, top: UniformsValue, height: UniformsValue) {
    this.scene = scene
    this.top = top
    this.height = height

    this.createCone({
      color: ColorEnum.CONE_COLOR,
      opacity: 0.6,
      position: {
        x: 0,
        y: 50,
        z: 0
      }
    })
  }
  createCone(options: ConeOptionsType) {
    const geometry = new ConeGeometry(15, 30, 4)

    const material = new ShaderMaterial({
      uniforms: {
        u_color: { value: new Color(options.color) },
        u_height: this.height,
        u_opacity: { value: options.opacity },
        u_top: this.top
      },
      vertexShader: Vertex,
      fragmentShader: Fragment
    })
    const mesh = new Mesh(geometry, material)
    mesh.position.copy(options.position as Vector3Like)
    mesh.rotateZ(-Math.PI)
    this.scene.add(mesh)
  }
}
