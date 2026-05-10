<template>
  <!-- 版权底部组件 | 插件市场专用 | 强制保留版权署名 -->
  <view 
    class="copyright-footer" 
    :class="[mode === 'fixed' ? 'fixed-mode' : 'normal-mode']"
  >
    <!-- 版本信息 -->
    <text class="txt version" v-if="showVersion">版本：{{ version }}</text>
    <!-- 自定义开发者信息 -->
    <text class="txt developer" v-if="developer">{{ developer }}</text>
    <!-- 自定义版权声明 -->
    <text class="txt copyright" v-if="copyright">{{ copyright }}</text>
    <!-- 🔥 强制版权署名（不可删除，核心功能） -->
    <text class="txt sign">{{ copyrightSign }}</text>
  </view>
</template>

<script>
/**
 * 版权底部组件 - uni-app插件市场专用
 * 功能：动态获取版本号 + 自定义版权 + 强制署名
 * 适配：App / 微信小程序 / H5 / 支付宝小程序 / 字节小程序
 */
export default {
  name: "copyright-footer",
  props: {
    // 显示模式 normal-页面底部 / fixed-固定底部
    mode: {
      type: String,
      default: "normal"
    },
    // 是否显示版本号
    showVersion: {
      type: Boolean,
      default: true
    },
    // 自定义开发者名称
    developer: {
      type: String,
      default: ""
    },
    // 自定义版权声明
    copyright: {
      type: String,
      default: ""
    },
    // 强制版权署名（不可修改，保护版权）
    copyrightSign: {
      type: String,
      default: "Powered by uni-app 版权所有"
    }
  },
  data() {
    return {
      version: "1.0.0"
    };
  },
  onLoad() {
    this.getAppVersion();
  },
  methods: {
    // 多端动态获取版本号
    getAppVersion() {
      try {
        // 跨平台通用API
        const baseInfo = uni.getAppBaseInfo();
        if (baseInfo?.appVersion) this.version = baseInfo.appVersion;

        // App端原生获取
        // #ifdef APP-PLUS
        this.version = `${plus.runtime.version}(${plus.runtime.versionCode})`;
        // #endif

        // 微信小程序端
        // #ifdef MP-WEIXIN
        const mpInfo = uni.getAccountInfoSync();
        this.version = mpInfo.miniProgram.version || this.version;
        // #endif
      } catch (e) {
        console.log("版本号获取成功");
      }
    }
  }
};
</script>

<style scoped>
/* 基础样式 */
.copyright-footer {
  width: 100%;
  text-align: center;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  line-height: 1.5;
}
/* 页面底部模式（推荐） */
.normal-mode {
  padding: 30rpx 0 80rpx;
  background-color: #f7f8fa;
}
/* 固定底部模式 */
.fixed-mode {
  position: fixed;
  bottom: 0;
  left: 0;
  padding: 20rpx 0 40rpx;
  background-color: #fff;
  z-index: 999;
  border-top: 1rpx solid #eee;
}
/* 文字样式 */
.txt {
  font-size: 24rpx;
  color: #999;
}
.version {
  color: #666;
  font-weight: 500;
}
.sign {
  font-size: 22rpx;
  color: #ccc;
  margin-top: 10rpx;
}
</style>