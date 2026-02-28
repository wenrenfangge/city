/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-10-15 13:28:06
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-16 11:13:23
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/smoke.ts
 * @Description: 烟雾预警
 */
import type { UniformsValue } from '@/enter/city'
import {
  BufferAttribute,
  BufferGeometry,
  Points,
  PointsMaterial,
  TextureLoader,
  type Scene
} from 'three'
export interface SmokeSpeed {
  x: number
  y: number
  z: number
}
export interface SmokeItem {
  opacity: number
  x: number
  y: number
  z: number
  speed: SmokeSpeed
  scale: number
  size: number
}
export class Smoke {
  scene: Scene
  time: UniformsValue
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
  points: Points | undefined
  /**
   * @description: 烟雾粒子数组
   */
  smoke: Array<SmokeItem> = []
  constructor(scene: Scene, time: UniformsValue) {
    this.scene = scene
    this.time = time

    this.init()
  }

  init() {
    this.geometry = new BufferGeometry()
    this.material = new PointsMaterial({
      size: 50,
      map: new TextureLoader().load('/assets/smoke.png'),
      transparent: true,
      depthWrite: false
    })
    this.material.onBeforeCompile = function (shader) {
      const vertex1 = `
        attribute float a_opacity;
        attribute float a_size;
        attribute float a_scale;
        varying float v_opacity;
        
        void main() {
          v_opacity = a_opacity;
      `

      const glPosition = `
        gl_PointSize = a_size * a_scale;
      `

      shader.vertexShader = shader.vertexShader.replace('void main() {', vertex1)
      shader.vertexShader = shader.vertexShader.replace('gl_PointSize = size', glPosition)

      const fragment1 = `
        varying float v_opacity;
      
        void main() {
      `
      const fragment2 = `
        gl_FragColor = vec4(outgoingLight, diffuseColor.a * v_opacity);
      `

      shader.fragmentShader = shader.fragmentShader.replace('void main() {', fragment1)
      shader.fragmentShader = shader.fragmentShader.replace(
        'gl_FragColor = vec4(outgoingLight, diffuseColor.a);',
        fragment2
      )
    }
    this.points = new Points(this.geometry, this.material)
    this.scene.add(this.points)
  }
  createParticle() {
    this.smoke.push({
      size: 50,
      opacity: 1,
      x: 0,
      y: 0,
      z: 0,
      speed: {
        x: Math.random(),
        y: Math.random() + 0.3,
        z: Math.random()
      },
      scale: 1
    })
  }
  setAttribute(
    positionList: Array<number>,
    opacityList: Array<number> = [],
    sizeList: Array<number> = [],
    scaleList: Array<number> = []
  ) {
    this.geometry?.setAttribute('position', new BufferAttribute(new Float32Array(positionList), 3))
    this.geometry?.setAttribute('a_opacity', new BufferAttribute(new Float32Array(opacityList), 1))
    this.geometry?.setAttribute('a_size', new BufferAttribute(new Float32Array(sizeList), 1))
    this.geometry?.setAttribute('a_scale', new BufferAttribute(new Float32Array(scaleList), 1))
  }
  update() {
    const positionList: Array<number> = []
    const sizeList: Array<number> = []
    const scaleList: Array<number> = []
    const opacityList: Array<number> = []
    this.smoke = this.smoke.filter((item) => {
      if (item.opacity < 0) {
        return false
      }
      item.opacity -= 0.01

      item.x = item.x + item.speed.x
      item.y = item.y + item.speed.y
      item.z = item.z + item.speed.z

      item.scale += 0.01

      positionList.push(item.x, item.y, item.z)
      sizeList.push(item.size)
      scaleList.push(item.scale)
      opacityList.push(item.opacity)

      return true
    })

    this.setAttribute(positionList, opacityList, sizeList, scaleList)
  }
  animation() {
    this.createParticle()
    this.update()
  }
}
