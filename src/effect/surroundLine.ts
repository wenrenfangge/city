/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-16 19:03:08
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-15 19:39:15
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/effect/surroundLine.ts
 * @Description: 获取加载的模型，修改色值并渲染到画布上
 */
import { ColorEnum } from '@/config'
import {
  Box3,
  Color,
  EdgesGeometry,
  LineSegments,
  Mesh,
  ShaderMaterial,
  type Object3D,
  type Scene
} from 'three'
import geometryVertexShader from '@/glsl/surroundLine/geometry/Vertex.glsl'
import geometryFragmentShader from '@/glsl/surroundLine/geometry/Fragment.glsl'
import lineVertexShader from '@/glsl/surroundLine/line/Vertex.glsl'
import lineFragmentShader from '@/glsl/surroundLine/line/Fragment.glsl'
import type { UniformsValue } from '@/enter/city'

interface SurroundLineArgs {
  meshColor?: string
  headColor?: string
  size?: number
}
export class SurroundLine {
  private scene: Scene
  private child: Mesh
  protected meshColor: string
  protected headColor: string
  protected size: number
  height: UniformsValue
  time: UniformsValue
  constructor(
    scene: Scene,
    child: Object3D,
    height: UniformsValue,
    time: UniformsValue,
    args: SurroundLineArgs = {}
  ) {
    const { meshColor = null, headColor = null, size = null } = args
    this.scene = scene
    this.child = child as Mesh
    this.meshColor = meshColor ?? ColorEnum.MESH
    this.headColor = headColor ?? ColorEnum.HEAD
    this.size = size ?? 100
    this.height = height ?? { value: 5 }
    this.time = time ?? { value: 0 }

    this.createMesh()
    this.createLine()
  }
  computedMesh() {
    this.child.geometry.computeBoundingBox()
    this.child.geometry.computeBoundingSphere()
  }
  createMesh() {
    this.computedMesh()
    const { max, min } = this.child.geometry.boundingBox as Box3
    const size = max.z - min.z
    if (this.child.isMesh) {
      const material = new ShaderMaterial({
        uniforms: {
          u_city_color: { value: new Color(this.meshColor) },
          u_head_color: { value: new Color(this.headColor) },
          u_size: { value: size },

          u_height: this.height,
          u_rising_color: { value: new Color(ColorEnum.RISING_COLOR) },
          u_time: this.time
        },
        vertexShader: geometryVertexShader,
        fragmentShader: geometryFragmentShader
      })
      const mesh = new Mesh(this.child.geometry, material)
      // 让mesh继承child的旋转、缩放、平移
      mesh.rotation.copy(this.child.rotation)
      mesh.scale.copy(this.child.scale)
      mesh.position.copy(this.child.position)

      this.scene.add(mesh)
    }
  }
  createLine() {
    const geometry = new EdgesGeometry(this.child.geometry)
    const { max, min } = this.child.geometry.boundingBox as Box3
    // api创建，不建议，用shader自由度更佳
    // const material = new LineBasicMaterial({ color: ColorEnum.SURROUND_LINE })
    const material = new ShaderMaterial({
      uniforms: {
        line_color: {
          value: new Color(ColorEnum.SURROUND_LINE)
        },
        u_time: this.time,
        u_max: { value: max },
        u_min: { value: min },
        live_color: { value: new Color(ColorEnum.LIVE_COLOR) }
      },
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader
    })

    const line = new LineSegments(geometry, material)

    line.position.copy(this.child.position)
    line.scale.copy(this.child.scale)
    line.rotation.copy(this.child.rotation)

    this.scene.add(line)
  }
}
