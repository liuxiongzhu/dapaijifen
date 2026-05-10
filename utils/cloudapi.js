import api from '@/utils/api.js'
import httprequest from "@/utils/request.js"

export default {
	// 获取当前用户信息
	async getCurrentUser() {
		try {
			console.log('开始获取用户信息...getCurrentUser')
			//1, 尝试获取本地缓存, 
			const cachedUser = uni.getStorageSync('current_user')
			console.log('本地缓存用户:', cachedUser)
			//2,如果本地没有,返回null, 如果有, 就请求数据库,并同步本地更新本地
			if (cachedUser) {
				console.log('未完成,此处需要去数据库获取数据,并同步到本地');

				return cachedUser;
			} else {
				return null
			}
		} catch (error) {
			console.error('获取用户信息失败:', error)
			// 出错时尝试返回本地缓存
			const cachedUser = uni.getStorageSync('currentUser')
			if (cachedUser && cachedUser._id) {
				console.log('错误时返回本地缓存用户')
				return cachedUser
			}
			throw error
		}
	},
	// 加入房间
	async joinRoom(_id, roomCode) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.joinRoom,
				data: {
					_id,
					roomCode
				}
			})
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			uni.showToast({
				title: error.message || '进入房间失败',
				icon: 'none'
			})
			return null
		}
	},

	// 获取用户当前进行中的游戏
	async getUserPlayingGame() {
		try {
			const res = await httprequest({
				url: api.dapaijifen.userPlayingGame
			})
			console.log('用户进行中游戏', res)
			// 安全返回数据，防崩溃
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			console.error('获取进行中游戏失败:', error)
			uni.showToast({
				title: error.message || '获取失败',
				icon: 'none'
			})
			return null
		}
	},



	// 开始游戏
	async startGame(roomId) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.startGame,
				data: {
					roomId: roomId
				}
			})
			return console.log('开始游戏返回值', res);

			const now = Date.now()

			await this.collections.rooms.doc(roomId).update({
				data: {
					gameStarted: true,
					status: 'playing',
					startTime: now
				}
			})

			return true
		} catch (error) {
			console.error('开始游戏失败:', error)
			throw error
		}
	},

	// 给分
	async giveScore(roomId, toUserId, score) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.giveScore,
				data: {
					roomId,
					toUserId,
					score
				}
			})
			console.log('给积分的返回值', res);
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			uni.showToast({
				title: error.message || '进入房间失败',
				icon: 'none'
			})
			return null
		}
	},


	// 退出游戏
	async exitRoom(roomId) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.exitRoom,
				data: {
					roomId: roomId
				}
			})
			console.log('退出游戏', res)
			// 安全返回数据，防崩溃
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			console.error('退出游戏失败:', error)
			uni.showToast({
				title: error.message || '退出游戏失败',
				icon: 'none'
			})
			return null
		}
	},


	// 结算游戏
	async settleGame(roomId) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.settleGame,
				data: {
					roomId: roomId
				}
			})
			console.log('结算游戏', res)
			// 安全返回数据，防崩溃
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			console.error('结算游戏失败:', error)
			uni.showToast({
				title: error.message || '结算游戏失败',
				icon: 'none'
			})
			return null
		}
	},
 

	// 获取房间给分记录
	async getScoreRecords(roomId) {
		try {
			const res = await httprequest({
				url: api.dapaijifen.getScoreRecords,
				data: {roomId}
			})
			console.log('获取给分记录', res)
			// 安全返回数据，防崩溃
			return res?.data || null
		} catch (error) {
			uni.hideLoading()
			console.error('获取给分记录失败:', error)
			uni.showToast({ 
				title: error.message || '获取给分记录失败',
				icon: 'none'
			})
			return null
		}
	},
	
	// 获取用户游戏历史
	async getUserGameHistory(page = 1, limit=100) {
	  try {
	  	const res = await httprequest({
	  		url: api.dapaijifen.getUserGameHistory,
	  		data: {page:page,limit:limit} 
	  	})
	  	console.log('获取游戏历史', res)
	  	// 安全返回数据，防崩溃
	  	return res?.data || null
	  } catch (error) {
	  	uni.hideLoading()
	  	console.error('获取游戏历史失败:', error)
	  	uni.showToast({
	  		title: error.message || '获取游戏历史失败',
	  		icon: 'none'
	  	})
	  	return null
	  }
	},
	// 清除用户信息（退出登录时调用）
	clearUser() {
	  uni.removeStorageSync('currentUser')
	  console.log('已清除用户信息')
	},
	
	/**
	 * 获取小程序二维码
	 * @param {obj} scene 页面参数,对象形式
	 * @param {number} [page=100] 跳转页面
	 */  
	async getQrcode(scene = null, page='pages/index/index') {
	  try {
	  	const res = await httprequest({
	  		url: api.common.getQrcode,
	  		data: {
			scene, // 你可以动态传牌局ID：game=+this.gameId
			  page, // 扫码跳转的小程序页面
					// page:'pages/profile/profile',
			}   
	  	})
	  	console.log('获取小程序二维码', res)
	  	// 安全返回数据，防崩溃
	  	return res?.data || null
	  } catch (error) {
	  	uni.hideLoading()
	  	console.error('获取小程序二维码失败:', error)
	  	uni.showToast({
	  		title: error.message || '获取小程序二维码失败',
	  		icon: 'none'
	  	})
	  	return null
	  }
	},
}