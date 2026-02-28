/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-26 12:18:39
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-27 16:38:49
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/font.ts
 * @Description: front
 */
import { Color, Mesh, ShaderMaterial, type Scene } from 'three'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { Font, FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import Vertex from '@/glsl/font/Vertex.glsl'
import Fragment from '@/glsl/font/Fragment.glsl'

export interface FontType {
  text: string
  size: number
  position: {
    x: number
    y: number
    z: number
  }
  rotate: number
  color: string
}
export class Fonts {
  scene: Scene
  font: Font | null
  fontList: Array<FontType>
  defaultFontList: Array<FontType> = [
    {
      text: '最高的楼',
      size: 20,
      position: {
        x: -10,
        y: 130,
        z: 410
      },
      rotate: Math.PI / 1.3,
      color: '#ffffff'
    },
    {
      text: '第二高',
      size: 20,
      position: {
        x: 180,
        y: 110,
        z: -70
      },
      rotate: Math.PI / 2,
      color: '#ffffff'
    }
  ]
  constructor(scene: Scene, fontList?: Array<FontType>) {
    this.scene = scene
    this.font = null
    this.fontList = fontList ?? this.defaultFontList

    this.init()
  }
  init() {
    const loader = new FontLoader()
    loader.load('/font.json', (font) => {
      this.font = font
      this.createTextQueue()
    })
  }
  // 创建文字几何体
  createTextQueue() {
    this.fontList.forEach((item) => {
      this.createText(item)
    })
  }
  createText(options: FontType) {
    const { text, size, position, rotate, color } = options
    const font = this.font
    if (!font) return
    const geometry = new TextGeometry(text, {
      font: this.font as Font,
      size: size,
      depth: 2
    })
    const material = new ShaderMaterial({
      uniforms: {
        u_color: { value: new Color(color) }
      },
      vertexShader: Vertex,
      fragmentShader: Fragment
    })
    const mesh = new Mesh(geometry, material)
    mesh.position.copy(position)
    mesh.rotateY(rotate)
    this.scene.add(mesh)
  }
}
