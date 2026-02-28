/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-27 21:02:43
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-16 11:13:06
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/rain.ts
 * @Description: rain
 */
import type { UniformsValue } from '@/enter/city'
import { Vector3, type Scene } from 'three'
import { PointsEffect, type PointListItemType } from './points'
export class Rain {
  scene: Scene
  time: UniformsValue
  /**
   * @description: 范围
   */
  range!: number
  /**
   * @description: 数量
   */
  count!: number
  /**
   * @description: 粒子
   */
  points: PointsEffect | undefined
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time
    this.range = 1000
    this.count = 800

    this.points = new PointsEffect(this.scene, {
      range: this.range,
      count: this.count,
      size: 10,
      opacity: 0.4,
      url: '/assets/rain.png',
      setAnimation: (item: PointListItemType) => {
        item.position.y -= item.speed.y

        // 边界检查
        if (item.position.y < 0) {
          item.position.y = this.range / 2
        }
      },
      setPosition: (item: PointListItemType) => {
        item.speed.y = 20
      }
    })
  }
  animation() {
    this.points?.animation()
  }
}
