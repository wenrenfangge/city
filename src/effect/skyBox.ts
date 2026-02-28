/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-16 19:29:32
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-16 11:13:15
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/backgraound.ts
 * @Description: 天空盒子
 */
import { DoubleSide, Mesh, MeshBasicMaterial, Scene, SphereGeometry, TextureLoader } from 'three'
export class SkyBox {
  url: string
  scene: Scene
  constructor(scene: Scene, url?: string) {
    // this.url = url ?? '/src/assets/white-bg.png'
    this.url = url ?? '/assets/black-bg.png'
    this.scene = scene

    this.init()
  }
  /**
   * @description: 创建天空盒子
   */
  init() {
    const loader = new TextureLoader()
    const geometry = new SphereGeometry(5000, 32, 32)
    const texture = new MeshBasicMaterial({
      map: loader.load(this.url),
      side: DoubleSide
    })
    const sphere = new Mesh(geometry, texture)
    sphere.position.copy({ x: 0, y: 0, z: 0 })
    this.scene.add(sphere)
  }
}
