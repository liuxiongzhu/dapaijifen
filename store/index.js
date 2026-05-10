// store/index.js
import Vue from 'vue'
import Vuex from 'vuex'
import state from "@/store/state.js"
import mutations from "@/store/mutations.js"
 
Vue.use(Vuex)
 
const store = new Vuex.Store({
  state:state,
  mutations: mutations
  // 可以继续添加 actions, getters 等
})
 
export default store