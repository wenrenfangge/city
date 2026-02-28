import type { UniformsValue } from '@/enter/city'
import { BufferGeometry, Points, PointsMaterial, TextureLoader, Vector3, type Scene } from 'three'

/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-27 11:13:36
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-16 11:13:31
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/snow.ts
 * @Description: snow
 */
export interface PointListItemType {
  position: Vector3
  speed: Vector3
}
export class Snow {
  scene: Scene
  time: UniformsValue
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
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time
    this.range = 1000
    this.count = 600
    this.pointList = []

    this.init()
  }
  init() {
    // 粒子喝粒子系统
    // 粒子材质
    this.material = new PointsMaterial({
      size: 30,
      map: new TextureLoader().load('/assets/snow.png'),
      transparent: true,
      opacity: 0.8,
      depthTest: false
    })
    // 粒子对象
    this.geometry = new BufferGeometry()
    for (let i = 0; i < this.count; i++) {
      const x = Math.random() * this.range - this.range / 2
      const y = Math.random() * this.range
      const z = Math.random() * this.range - this.range / 2

      const speedX = Math.random() - 0.5
      const speedY = Math.random() + 0.4
      const speedZ = Math.random() - 0.5

      this.pointList.push({
        position: new Vector3(x, y, z),
        speed: new Vector3(speedX, speedY, speedZ)
      })
    }
    this.geometry.setFromPoints(this.pointList.map((item) => item.position))
    // 粒子系统
    this.point = new Points(this.geometry, this.material)
    this.scene.add(this.point)
  }
  animation() {
    if (!this) {
      return
    }
    this.pointList.forEach((item) => {
      item.position.x -= item.speed.x
      item.position.y -= item.speed.y
      item.position.z -= item.speed.z

      if (item.position.y < -this.range) {
        item.position.y = this.range / 2
      }

      if (item.position.x < -this.range) {
        item.position.x = this.range / 2
      }

      if (item.position.z < -this.range) {
        item.position.z = this.range / 2
      }

      this.geometry?.setFromPoints(this.pointList.map((item) => item.position))
    })
    requestAnimationFrame(this.animation)
  }
}
