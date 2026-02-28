import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { City } from './city'
/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-16 13:08:25
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-10-15 19:20:50
 * @FilePath: /studyWebGL/city/src/enter/index.ts
 * @Description: 城市3D可视化入口文件
 */
import {
  AmbientLight,
  Clock,
  Color,
  DirectionalLight,
  PerspectiveCamera,
  Scene,
  WebGLRenderer
} from 'three'

export const initCity = () => {
  const canvas = document.getElementById('canvas') as HTMLCanvasElement
  // 创建场景
  const scene = new Scene()
  // #region 设置摄像机
  // 创建相机
  const camera = new PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 100000)
  camera.position.set(1000, 500, 100)
  // 添加相机
  scene.add(camera)

  // 轨道相机
  const orbitControls = new OrbitControls(camera, canvas)
  // 是否有惯性
  orbitControls.enableDamping = true
  // 设置阻尼
  orbitControls.dampingFactor = 0.1
  // 是否可以缩放
  orbitControls.enableZoom = true
  // 设置相机距离
  orbitControls.minDistance = 100
  orbitControls.maxDistance = 2000
  // 开启右键拖动
  // orbitControls.enablePan = true

  // #endregion

  //#region 灯光
  // 环境光
  const ambientLight = new AmbientLight(0xadadad)
  scene.add(ambientLight)
  // 平行光
  const directionalLight = new DirectionalLight(0xffffff)
  directionalLight.position.set(0, 0, 0)
  scene.add(directionalLight)
  //#endregion

  // 创建渲染器
  const renderer = new WebGLRenderer({ canvas: canvas })
  // 设置大小
  renderer.setSize(window.innerWidth, window.innerHeight)
  // 设置像素比
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  // 设置场景颜色
  renderer.setClearColor(new Color(0x000000), 1)

  const city = new City(scene, camera, orbitControls)
  const clock = new Clock()

  const start = () => {
    city.start(clock.getDelta())
    orbitControls.update()
    // 渲染
    renderer.render(scene, camera)
    requestAnimationFrame(start)
  }
  start()

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })

  return { scene, camera, renderer }
}
