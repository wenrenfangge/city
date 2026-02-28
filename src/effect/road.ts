/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-25 19:35:15
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-26 22:20:30
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/road.ts
 * @Description: Road
 */
import type { UniformsValue } from '@/enter/city'
import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  Points,
  ShaderMaterial,
  Vector3,
  type Scene
} from 'three'
import Vertex from '@/glsl/fly/Vertex.glsl'
import Fragment from '@/glsl/fly/Fragment.glsl'
import { ColorEnum } from '@/config'

export interface RoadPositionOptionsType {
  x: number
  y: number
  z: number
}
export interface RoadOptionsType {
  range: number
  height: number
  color: string
  size: number
}
export class Road {
  scene: Scene
  time: UniformsValue
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time

    this.createRoad({
      range: 200,
      height: 300,
      color: ColorEnum.FLY_COLOR,
      size: 30
    })
  }
  createRoad(options: RoadOptionsType) {
    const curve = new CatmullRomCurve3([
      new Vector3(-320, 0, 160),
      new Vector3(-150, 0, -40),
      new Vector3(-10, 0, -35),
      new Vector3(40, 0, 40),
      new Vector3(30, 0, 150),
      new Vector3(-100, 0, 310)
    ])
    const points = curve.getPoints(400)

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
        u_total: { value: 400 }
      },
      transparent: true,
      vertexShader: Vertex,
      fragmentShader: Fragment
    })
    const mesh = new Points(geometry, material)
    this.scene.add(mesh)
  }
}
