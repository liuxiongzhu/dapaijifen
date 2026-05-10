<script>
	// import Share from '@/utils/shareMixin.js'
	export default {
		onLaunch: function() {
			 console.log('App Launch')
			    // ============== 前端版本更新检测（小程序+APP通用） ==============
		this.checkAppUpdate()
		},
		onShow: function() {
			console.log('App Show') 
		},
		onHide: function() {
			console.log('App Hide')
		} ,
		methods: {
		    // 检测版本更新
		    checkAppUpdate() {
		      // #ifdef MP-WEIXIN
		      // 微信小程序更新机制
		      const updateManager = wx.getUpdateManager()
		      // 检测到新版本
		      updateManager.onCheckForUpdate((res) => {
		        if (res.hasUpdate) {
		          uni.showLoading({ title: '正在下载新版本...' })
		        }
		      })
		      // 新版本下载完成
		      updateManager.onUpdateReady(() => {
		        uni.hideLoading()
		        uni.showModal({
		          title: '更新提示',
		          content: '新版本已经准备好，是否重启应用？',
		          showCancel: false,
		          confirmText: '立即更新',
		          success: () => {
		            // 重启小程序并应用新版本
		            updateManager.applyUpdate()
		          }
		        })
		      })
		      // 新版本下载失败
		      updateManager.onUpdateFailed(() => {
		        uni.hideLoading()
		        uni.showModal({
		          title: '更新失败',
		          content: '新版本下载失败，请检查网络后重试~',
		          showCancel: false
		        })
		      })
		      // #endif
		
		      // #ifdef APP-PLUS
		      // APP 热更新/整包更新
		      const updateManager = uni.getUpdateManager()
		      updateManager.onCheckForUpdate((res) => {
		        if (res.hasUpdate) {
		          uni.showLoading({ title: '正在更新...' })
		        }
		      })
		      updateManager.onUpdateReady(() => {
		        uni.hideLoading()
		        uni.showModal({
		          title: '更新提示',
		          content: '新版本已下载完成，重启后生效',
		          confirmText: '立即重启',
		          showCancel: false,
		          success: () => {
		            updateManager.applyUpdate()
		          }
		        })
		      })
		      updateManager.onUpdateFailed(() => {
		        uni.hideLoading()
		        uni.showToast({ title: '更新失败', icon: 'none' })
		      })
		      // #endif
		    }
		  },
	}
</script>

<style lang="scss">
	/*每个页面公共css */
		/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
		// @import "@/uni_modules/uview-ui/index.scss";
</style>
