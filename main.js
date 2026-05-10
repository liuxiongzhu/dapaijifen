import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
import uView from '@/uni_modules/uview-ui'
import store from '@/store/index.js'
import api from '@/utils/api.js'
import navigate from '@/utils/navigate';
import httprequest from "@/utils/request.js"
import shareMixin from '@/utils/shareMixin.js'
// Vue.mixin(shareMixin)
// Vue.use(uView)
Vue.config.productionTip = false      

Vue.prototype.$api=api
Vue.prototype.$http=httprequest 
Vue.prototype.$navigate=navigate 
Vue.prototype.$store=store
Vue.prototype.$share =shareMixin

// 初始化云开发
wx.cloud.init({
  env: 'cloud1-4g35yez868446a0c', // 使用正确的云开发环境ID
  traceUser: true
})

App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif











// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif