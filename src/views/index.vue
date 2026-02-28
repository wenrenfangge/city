<!--
 * @Author: 闻人放歌 wenrenfangge@gmail.com
 * @Date: 2024-08-14 13:26:59
 * @LastEditors: 闻人放歌 wenrenfangge@gmail.com
 * @LastEditTime: 2024-09-16 15:16:28
 * @FilePath: /vite-basis-vue3-starter/src/views/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <canvas id="canvas"> 此浏览器不支持canvas, 请使用支持canvas的浏览器 </canvas>
  <ReloadPrompt />
</template>
<script lang="ts" setup>
import { initCity } from '@/enter'
import { registerSW } from 'virtual:pwa-register'

onMounted(() => {
  initCity()
  registerSW({
    immediate: true,
    // onNeedRefresh() {
    //   console.log('onNeedRefresh')
    // },
    onRegisteredSW(_swScriptUrl: any, registration: any) {
      registration & registration.update()
    }
  })
})
</script>

<route lang="yaml">
meta:
  layout: DefaultLayout
</route>

<style lang="scss" scoped></style>
