/*
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-09-16 16:53:44
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-16 18:10:47
 * @FilePath: /studyWebGL/Users/wenrenfangge/Documents/study/imooc/webgl/city/src/utils/index.ts
 * @Description: 工具类
 */
import type { Group, Object3DEventMap } from 'three'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'

/**
 * @description: 加载模型
 * @param url 加载链接
 * @returns 加载结果
 */
export const loadFBX = (url: string) => {
  return new Promise<Group<Object3DEventMap>>((resolve, reject) => {
    const loader = new FBXLoader()
    loader.load(
      url,
      (fbx) => {
        resolve(fbx)
      },
      () => {},
      (error) => {
        reject(error)
      }
    )
  })
}
