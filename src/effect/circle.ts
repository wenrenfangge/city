/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-24 23:20:23
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-25 14:14:29
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/circle.ts
 * @Description: circle
 */
import type { UniformsValue } from '@/enter/city'
import type { Scene } from 'three'
import { Cylinder, type CylinderOptionsType } from './cylinder'
import { ColorEnum } from '@/config'
export class Circle {
  config: CylinderOptionsType
  constructor(scene: Scene, time: UniformsValue) {
    this.config = {
      radius: 50,
      height: 1,
      color: ColorEnum.CIRCLE_COLOR,
      open: false,
      opacity: 0.6,
      position: {
        x: 300,
        y: 0,
        z: 300
      },
      speed: 1.0
    }

    new Cylinder(scene, time).createCylinder(this.config)
  }
}
