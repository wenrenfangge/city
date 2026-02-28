/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-25 19:35:15
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-26 11:15:30
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/fly.ts
 * @Description: fly
 */
import type { UniformsValue } from '@/enter/city'
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Points,
  QuadraticBezierCurve3,
  ShaderMaterial,
  Vector3,
  type Scene
} from 'three'
import Vertex from '@/glsl/fly/Vertex.glsl'
import Fragment from '@/glsl/fly/Fragment.glsl'
import { ColorEnum } from '@/config'

export interface FlyPositionOptionsType {
  x: number
  y: number
  z: number
}
export interface FlyOptionsType {
  source: FlyPositionOptionsType
  target: FlyPositionOptionsType
  range: number
  height: number
  color: string
  size: number
}
export class Fly {
  scene: Scene
  time: UniformsValue
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time

    this.createFly({
      source: {
        x: 300,
        y: 0,
        z: -200
      },
      target: {
        x: -500,
        y: 0,
        z: -240
      },
      range: 200,
      height: 300,
      color: ColorEnum.FLY_COLOR,
      size: 30
    })
  }
  createFly(options: FlyOptionsType) {
    const source = new Vector3(options.source.x, options.source.y, options.source.z)
    const target = new Vector3(options.target.x, options.target.y, options.target.z)
    // 计算起始点和终止点的中心位置
    const center = target.clone().lerp(source, 0.5)
    // 设置中心位置高度
    center.y += options.height

    const len = parseInt(source.distanceTo(target).toString())

    const curve = new QuadraticBezierCurve3(source, center, target)
    const points = curve.getPoints(len)

    const positions: Array<number> = []
    const aPositions: Array<number> = []
    points.forEach((item: Vector3, index) => {
      positions.push(item.x, item.y, item.z)
      aPositions.push(index)
    })

    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    geometry.setAttribute('a_position', new Float32BufferAttribute(aPositions, 1))

    const material = new ShaderMaterial({
      uniforms: {
        u_color: { value: new Color(options.color) },
        u_time: this.time,
        u_range: { value: options.range },
        u_size: { value: options.size },
        u_total: { value: len }
      },
      transparent: true,
      vertexShader: Vertex,
      fragmentShader: Fragment
    })
    const mesh = new Points(geometry, material)
    this.scene.add(mesh)
  }
}
