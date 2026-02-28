/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-28 12:16:35
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-15 12:55:04
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/points.ts
 * @Description: 粒子特效
 */
import type { UniformsValue } from '@/enter/city'
import { BufferGeometry, PointsMaterial, TextureLoader, Vector3, type Scene, Points } from 'three'

export interface OptionsType {
  size?: number
  opacity?: number
  range?: number
  count?: number
  setAnimation: Function
  setPosition: Function
  url: string
}
export interface PointListItemType {
  position: Vector3
  speed: Vector3
}
export class PointsEffect {
  scene: Scene
  pointList: Array<PointListItemType>
  /**
   * @description: 雪花范围
   */
  range: number
  /**
   * @description: 雪花数量
   */
  count: number
  /**
   * @description: 贴图大小
   */
  size?: number
  /**
   * @description: 贴图透明度
   * @default 1
   */
  opacity?: number
  /**
   * @description: 粒子动画函数
   */
  setAnimation: Function
  /**
   * @description: 粒子位置函数
   * @default () => { x: 0, y: 0, z: 0 }
   */
  setPosition: Function
  /**
   * @description: 粒子贴图
   */
  url: string
  /**
   * @description: 粒子材质
   */
  material: PointsMaterial | undefined
  /**
   * @description: 粒子对象
   */
  geometry: BufferGeometry | undefined
  /**
   * @description: 粒子
   */
  point: Points | undefined
  constructor(scene: Scene, options: OptionsType) {
    this.scene = scene
    const { size, opacity, range, count, setAnimation, setPosition, url } = options
    this.size = size
    this.opacity = opacity
    this.range = range ?? 1
    this.count = count ?? 0
    this.setAnimation = setAnimation
    this.setPosition = setPosition
    this.url = url
    this.pointList = []

    this.init()
  }
  init() {
    this.material = new PointsMaterial({
      size: this.size,
      map: new TextureLoader().load(this.url),
      transparent: true,
      opacity: this.opacity,
      depthTest: false
    })

    this.geometry = new BufferGeometry()

    for (let i = 0; i < this.count; i++) {
      const position = new Vector3(
        Math.random() * this.range - this.range / 2,
        Math.random() * this.range,
        Math.random() * this.range - this.range / 2
      )
      const pointItem = { position, speed: new Vector3(0, 0, 0) }
      this.setPosition(pointItem)
      this.pointList?.push(pointItem)
    }
    this.geometry.setFromPoints(this.pointList?.map((item) => item.position) ?? [])

    this.point = new Points(this.geometry, this.material)
    this.scene.add(this.point)
  }
  animation() {
    this.pointList?.forEach((item) => {
      this.setAnimation(item)
    })

    this.geometry?.setFromPoints(this.pointList?.map((item) => item.position) ?? [])
  }
}
