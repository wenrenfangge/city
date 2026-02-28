/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-16 14:45:16
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-16 11:08:19
 * @FilePath: /studyWebGL/city/src/enter/city.ts
 * @Description: 城市模型操作类
 */
import { SkyBox } from '@/effect/skyBox'
import { SurroundLine } from '@/effect/surroundLine'
import { loadFBX } from '@/utils'
import { Camera, Raycaster, Vector3, type Object3D, type Object3DEventMap, type Scene } from 'three'
import { Tween } from '@tweenjs/tween.js'
import { Radar } from '@/effect/radar'
import { Wall } from '@/effect/wall'
import { Circle } from '@/effect/circle'
import { Ball } from '@/effect/ball'
import { Cone } from '@/effect/cone'
import { Fly } from '@/effect/fly'
import { Road } from '@/effect/road'
import { Fonts } from '@/effect/font'
import { Snow } from '@/effect/snow'
import { Rain } from '@/effect/rain'
import type { OrbitControls } from 'three/examples/jsm/Addons.js'
import { Smoke } from '@/effect/smoke'

export interface UniformsValue {
  value: number
}
export interface EffectItemType {
  animation: () => void
}
export interface EffectType {
  snow: EffectItemType
  [key: string]: EffectItemType | any
}
export class City {
  protected scene: Scene
  protected camera: Camera
  protected controls: OrbitControls
  tweenPosition: any
  tweenRotation: any
  proportion: number
  animateDuration: number
  height: UniformsValue
  time: UniformsValue
  top: UniformsValue
  flag: boolean
  effect: EffectType
  constructor(
    scene: Scene,
    camera: Camera,
    controls: OrbitControls,
    proportion?: number,
    animateDuration?: number
  ) {
    this.scene = scene
    this.camera = camera
    this.controls = controls
    this.proportion = proportion ?? 2
    this.animateDuration = animateDuration ?? 1000
    this.height = {
      value: 5
    }
    this.time = {
      value: 0
    }
    this.top = {
      value: 0
    }
    this.effect = {
      snow: {
        animation: function (): void {}
      }
    }
    this.flag = false

    this.loadCity()
  }
  /**
   * @description: 加载模型，并渲染到画布上
   */
  loadCity() {
    loadFBX('/assets/model/beijing.fbx').then((fbx: Object3D<Object3DEventMap>) => {
      fbx.traverse((child) => {
        child.type !== 'Group' && new SurroundLine(this.scene, child, this.height, this.time)
      })
      this.initEffect()
    })
  }
  /**
   * @description: 初始化效果
   */
  initEffect() {
    // new SkyBox(this.scene)
    new Radar(this.scene, this.time)
    new Wall(this.scene, this.time)
    new Circle(this.scene, this.time)
    new Ball(this.scene, this.time)
    new Cone(this.scene, this.top, this.height)
    new Fly(this.scene, this.time)
    new Road(this.scene, this.time)
    new Fonts(this.scene)
    // this.effect.snow = new Snow(this.scene, this.time)
    this.effect.rain = new Rain(this.scene, this.time)
    this.effect.smoke = new Smoke(this.scene, this.time)

    this.addClickEvent()
    // this.addWheel()
  }
  /**
   * 让场景跟随鼠标的坐标进行缩放
   */
  addWheel() {
    const body = document.body
    body.onwheel = (event: any) => {
      const zoom = 30
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1

      const vector = new Vector3(x, y, 0.5)
      vector.unproject(this.camera)
      vector.sub(this.camera.position).normalize()

      if (event.wheelDelta > 0) {
        this.camera.position.x += vector.x * zoom
        this.camera.position.y += vector.y * zoom
        this.camera.position.z += vector.z * zoom

        this.controls.target.x += vector.x * zoom
        this.controls.target.y += vector.y * zoom
        this.controls.target.z += vector.z * zoom
      } else {
        this.camera.position.x -= vector.x * zoom
        this.camera.position.y -= vector.y * zoom
        this.camera.position.z -= vector.z * zoom

        this.controls.target.x -= vector.x * zoom
        this.controls.target.y -= vector.y * zoom
        this.controls.target.z -= vector.z * zoom
      }
    }
  }
  /**
   * @description: 添加点击事件，处理鼠标拖动冲突
   */
  addClickEvent() {
    let flag = true
    document.onmousedown = () => {
      flag = true
      document.onmousemove = () => {
        flag = false
      }
    }
    document.onmouseup = (event: MouseEvent) => {
      if (flag) {
        this.clickEvent(event)
      }
      document.onmousemove = null
    }
  }
  /**
   * @description: 点击聚焦
   */
  clickEvent(event: MouseEvent) {
    // 获取浏览器坐标
    const x = (event.clientX / window.innerWidth) * 2 - 1
    const y = -(event.clientY / window.innerHeight) * 2 + 1

    // 将坐标转换为屏幕坐标
    const vector = new Vector3(x, y, 0.5)

    // 将屏幕坐标转换为世界坐标
    const worldVector = vector.unproject(this.camera)

    // 序列化世界坐标
    const serializeVector = worldVector.sub(this.camera.position).normalize()
    // 创建射线
    const rayCaster = new Raycaster(this.camera.position, serializeVector)
    // 射线检测
    const intersects = rayCaster.intersectObjects(this.scene.children, true)
    if (intersects.length) {
      const point3d = intersects[0]
      if (point3d) {
        this.tweenPosition = new Tween(this.camera.position)
          .to(
            {
              x: point3d.point.x * this.proportion,
              y: point3d.point.y * this.proportion,
              z: point3d.point.z * this.proportion
            },
            this.animateDuration
          )
          .start()
        this.tweenRotation = new Tween(this.camera.rotation)
          .to(
            {
              x: this.camera.rotation.x * this.proportion,
              y: this.camera.rotation.y * this.proportion,
              z: this.camera.rotation.z * this.proportion
            },
            this.animateDuration
          )
          .start()
      }
    }
  }
  start(delta: number) {
    for (const key in this.effect) {
      this.effect[key] && this.effect[key]?.animation()
    }
    if (this.tweenPosition && this.tweenRotation) {
      this.tweenPosition.update()
      this.tweenRotation.update()
    }
    this.time.value += delta
    this.height.value += 0.4
    if (this.height.value > 160) {
      this.height.value = 5
    }

    if (this.top.value > 15 || this.top.value < 0) {
      this.flag = !this.flag
    }
    this.top.value += this.flag ? -0.8 : 0.8
  }
}
