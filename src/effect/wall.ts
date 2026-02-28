/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-24 21:56:05
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-19 14:32:12
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/wall.ts
 * @Description: wall
 */
import { ColorEnum } from '@/config'
import type { UniformsValue } from '@/enter/city'
import { type Scene } from 'three'
import { Cylinder, type CylinderOptionsType } from './cylinder'

export class Wall {
  scene: Scene
  time: UniformsValue
  config: CylinderOptionsType
  color: string
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time
    this.color = ColorEnum.WALL_COLOR
    this.config = {
      radius: 50,
      height: 50,
      open: true,
      opacity: 0.5,
      color: ColorEnum.WALL_COLOR,
      position: {
        x: 0,
        y: 0,
        z: 0
      },
      speed: 2.0
    }

    new Cylinder(this.scene, this.time).createCylinder(this.config)
  }
}
