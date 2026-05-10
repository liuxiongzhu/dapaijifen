<template>
	<view class="container">
		<view class="header">
			<image class="logo" src="@/static/logo1.png"></image>
			<text class="title">胡了打牌</text>
			<text class="subtitle">自动记账,轻松打牌</text>
		</view>

		<view class="button-list">
			<view v-for="item in menuItems" :key="item.key" class="button-item" @click="onMenuItem(item.key)">
				<view class="button-icon">{{ item.icon }}</view>
				<view class="button-content">
					<text class="button-title">{{ item.title }}</text>
					<text class="button-desc">{{ item.desc }}</text>
				</view>
				<text class="button-arrow">></text>
			</view>
		</view>

		<!-- 二维码弹窗 -->
		<view class="modal-mask" v-if="showQRModal" @click="closeQRModal">
			<view class="qr-content" @click.stop>
				<view class="qr-header">
					<text class="qr-title">好工具当然分享给好朋友! ^v^~</text>
					<text class="close-btn" @click="closeQRModal">×</text>
				</view>
				<view class="qr-image">
					<image :src="qrcodeUrl" mode="widthFix" class="qrcode-img"></image>
				</view>
				<button @click="saveQrcode" :disabled="qrcodeUrl?false:true" type='primary'
					size="default">保存到相册</button>









				<!-- <view class="qr-image">
					<text class="qr-placeholder">小程序二维码</text>
				</view> -->
				<!-- <text class="qr-tip">长按保存图片，分享给朋友</text> -->



			</view>
		</view>

		<!-- 输入房间码弹窗 -->
		<view class="modal-mask modal-mask--front" v-if="showRoomCodeModal" @click="closeRoomCodeModal">
			<view class="room-modal-panel" @click.stop>
				<view class="room-modal-header">
					<text class="room-modal-title">加入房间</text>
					<text class="close-btn" @click="closeRoomCodeModal">×</text>
				</view>
				<text class="room-modal-desc">请输入房主分享的 6 位数字房间号</text>
				<view class="room-code-input-wrap">
					<input class="room-code-input" type="digit" maxlength="6" :focus="roomCodeInputFocus"
						v-model="inputRoomCode" placeholder=" " placeholder-class="room-code-placeholder"
						@input="onRoomCodeInput" confirm-type="done" @confirm="confirmJoinByRoomCode" />
				</view>
				<view class="room-modal-actions">
					<view class="room-btn room-btn-cancel" @click="closeRoomCodeModal">取消</view>
					<view class="room-btn room-btn-primary" @click="confirmJoinByRoomCode">加入</view>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import Share from '@/utils/shareMixin.js'
	import CloudAPI from '@/utils/cloudapi.js'
	export default {
		data() {
			return {
				qrcodeUrl: null,
				showQRModal: false,
				showRoomCodeModal: false,
				inputRoomCode: '',
				roomCodeInputFocus: false,
				menuItems: [{
						key: 'multi',
						icon: '👥',
						title: '创建房间',
						desc: '邀请朋友一起计分'
					},
					// {
					// 	key: 'single',
					// 	icon: '👤',
					// 	title: '开始计分 - 单人模式',
					// 	desc: '房主计分，适合单人记录'
					// },
					{
						key: 'join',
						icon: '📱',
						title: '加入房间',
						desc: '输入房间号快速加入游戏'
					},
					{
						key: 'qrcode',
						icon: '🔗',
						title: '小程序二维码',
						desc: '获取小程序二维码给朋友'
					}
				]
			}
		},
		onShow() {
			this.getUserPlayingGame();
		},
		onShareAppMessage() {
			var userInfo =  uni.getStorageSync('current_user');
			return this.$share.onShareAppMessage(null,userInfo);
		}, 
		onShareTimeline() {
			return this.$share.onShareTimeline();
		},

		onLoad(options) {
			var roomCode = ''; //初始化房间号
			var shareUserId = ''; //初始化推荐人
			if (options.scene) {
				// 1. 解码（兼容微信/抖音）
				var scene = decodeURIComponent(options.scene);
				// 2. 下划线拆分（固定顺序，绝对安全）
				var [roomCode, shareUserId] = scene.split('_');
				// 3. 业务使用
				roomCode = roomCode;
				shareUserId = shareUserId;
				// 4. 调用接口：上报分享记录（推荐人统计）
				// this.reportShareLog(gameId, shareUserId);
			}
			console.log('进入小程序首页获取到的参数', options);
			console.log(`房间号:${roomCode},推荐人:${shareUserId}`);
			const isRoomValid = (roomCode) => !!(roomCode && roomCode != 0);
			if (roomCode && roomCode != 0) {
				console.log('房间号有效,需要加入房间');
				this.joinRoom('', roomCode);
			}
		},
		methods: {
			onMenuItem(key) {
				const actions = {
					multi: () => this.createRoom('multi'),
					single: () => this.createRoom('single'),
					join: () => this.roomCodeToJoin(),
					qrcode: () => this.showQRCode()
				};
				actions[key]?.();
			},

			// 检查用户登录状态
			async checkLogin() {
				try {
					const userInfo = await CloudAPI.getCurrentUser();
					return !!userInfo;
				} catch (error) {
					console.error('检查登录状态失败:', error);
					return false;
				}
			},

			// 获取用户当前进行中的游戏
			async getUserPlayingGame() {
				if (!await this.checkLogin()) return;
				const userPlayingGame = await CloudAPI.getUserPlayingGame();
				if (!userPlayingGame) return;
				uni.showModal({
					title: '提示',
					content: '您有正在进行中的游戏,请继续或结束',
					showCancel: false,
					success: () => {
						this.joinRoom(userPlayingGame._id, userPlayingGame.roomCode);
					}
				});
			},

			// 跳转到登录页面  
			goToLogin() {
				uni.showModal({
					title: '提示',
					content: '请先登录后再使用该功能',
					success: (res) => {
						if (res.confirm) {
							uni.switchTab({
								url: '/pages/profile/profile'
							});
						}
					}
				});
			},

			/**
			 * 创建游戏
			 */
			async createRoom(mode) {
				if (!await this.checkLogin()) {
					this.goToLogin();
					return;
				}

				uni.$u.throttle(async () => {
					uni.showLoading({
						title: '创建房间中...'
					});

					try {
						const res = await this.$http({
							url: this.$api.dapaijifen.createRoom,
							data: {
								mode
							}
						});

						uni.hideLoading();
						this.joinRoom(res.data._id, res.data.roomCode);
						if (res.msg) {
							uni.showToast({
								title: res.msg,
								icon: 'success'
							});
						}
					} catch (error) {
						uni.hideLoading();
						console.error('创建房间失败:', error);
						uni.showToast({
							title: error.message || '创建房间失败',
							icon: 'none'
						});
					}
				}, 1500, true);
			},

			/**
			 * 加入房间
			 */
			async joinRoom(_id = '', roomCode = '') {
				const isLogin = await this.checkLogin();
				if (!isLogin) {
					uni.setStorageSync('pendingRoomCode', roomCode);
					this.goToLogin();
					return;
				}

				try {
					uni.showLoading({
						title: '准备进入房间...'
					});
					const roomInfo = await CloudAPI.joinRoom(_id, roomCode);
					uni.hideLoading();
					if (!roomInfo) return;

					this.$navigate.room.room(roomInfo);
				} catch (error) {
					uni.hideLoading();
					console.error('加入房间失败:', error);
					uni.showToast({
						title: error.message || '加入房间失败',
						icon: 'none'
					});
				}
			},
			/**
			 * 输入房间号快速加入房间
			 */
			roomCodeToJoin() {
				this.inputRoomCode = '';
				this.showRoomCodeModal = true;
				this.$nextTick(() => {
					this.roomCodeInputFocus = true;
				});
			},

			closeRoomCodeModal() {
				this.showRoomCodeModal = false;
				this.roomCodeInputFocus = false;
				this.inputRoomCode = '';
			},

			onRoomCodeInput(e) {
				const v = (e.detail.value || '').replace(/\D/g, '').slice(0, 6);
				this.inputRoomCode = v;
			},

			confirmJoinByRoomCode() {
				const code = (this.inputRoomCode || '').trim();
				const roomCode = this.parseRoomCode(code);
				if (!roomCode) {
					uni.showToast({
						title: '请输入6位数字房间号',
						icon: 'none'
					});
					return;
				}
				this.closeRoomCodeModal();
				this.joinRoom('', roomCode);
			},

			// 解析房间码
			parseRoomCode(code) {
				// 检查是否为6位数字房间码
				if (/^\d{6}$/.test(code)) {
					return code;
				}
				return null;
			},



			// 显示小程序二维码
			showQRCode() {
				this.getMiniQrcode();
				this.showQRModal = true;
			},

			// 关闭二维码弹窗
			closeQRModal() {
				this.showQRModal = false;
			},

			// 获取二维码（不变） 
			async getMiniQrcode() {
				uni.showLoading({
					title: '生成中...'
				})
				const userInfo = await CloudAPI.getCurrentUser();
				var user_id = 0;
				var roomCode = 0;
				if (userInfo) {
					user_id = userInfo.id;
				}
				var scene = `${roomCode}_${user_id}`; //待传送的scene参数
				// this.showQRModal = true
				const Qrcode = await CloudAPI.getQrcode(scene);
				this.qrcodeUrl = Qrcode.qrcode_base64;
				// uni.request({
				// 	url: 'http://你的域名/api/mini/getqrcode',
				// 	method: 'GET',
				// 	data: {
				// 		scene: 'game=1001',
				// 		page: 'pages/index/index'
				// 	},
				// 	success: (res) => {
				// 		if (res.data.code === 200) {
				// 			this.qrcodeUrl = res.data.data.qrcode_base64
				// 		} else {
				// 			uni.showToast({
				// 				title: res.data.msg,
				// 				icon: 'none'
				// 			})
				// 		}
				// 	},
				// 	fail: () => uni.showToast({
				// 		title: '网络异常',
				// 		icon: 'none'
				// 	}),
				// 	complete: () => uni.hideLoading()
				// })
			},

			// 关闭弹窗
			closeQRModal() {
				this.showQRModal = false
				this.qrcodeUrl = ''
			},

			// ============== 修复后：微信/抖音/苹果全兼容保存 ==============
			saveQrcode() {
				if (!this.qrcodeUrl) {
					uni.showToast({
						title: '二维码未生成',
						icon: 'none'
					})
					return
				}

				// 1. 必备：去掉base64前缀（微信/抖音都需要）
				const base64Data = this.qrcodeUrl.replace(/^data:image\/\w+;base64,/, '')
				// 2. 获取文件管理器
				const fs = uni.getFileSystemManager()
				// 3. 生成临时文件路径
				const tempFilePath = `${wx.env.USER_DATA_PATH}/qrcode_${Date.now()}.png`

				// 4. 写入临时文件
				fs.writeFile({
					filePath: tempFilePath,
					data: base64Data,
					encoding: 'base64',
					success: () => {
						// 5. 写入成功，保存到相册
						uni.saveImageToPhotosAlbum({
							filePath: tempFilePath,
							success: () => {
								uni.showToast({
									title: '保存成功！'
								})
								this.closeQRModal()
							},
							fail: (err) => {
								// 权限不足，跳转设置
								uni.showModal({
									title: '提示',
									content: '未开启相册权限，是否前往设置？',
									confirmText: '去开启',
									success: (res) => {
										if (res.confirm) uni.openSetting()
									}
								})
							}
						})
					},
					fail: () => {
						uni.showToast({
							title: '图片处理失败',
							icon: 'none'
						})
					}
				})
			}


		}
	}
</script>

<style scoped>
	.container {
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 0 40rpx;
	}

	.header {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 80rpx 0 60rpx;
	}

	.logo {
		width: 150rpx;
		height: 150rpx;
		border-radius: 60rpx;
		margin-bottom: 30rpx;
		box-shadow: 0 8rpx 25rpx rgba(0, 0, 0, 0.15);
	}

	.title {
		font-size: 48rpx;
		font-weight: bold;
		color: #FFFFFF;
		margin-bottom: 15rpx;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
	}

	.subtitle {
		font-size: 28rpx;
		color: rgba(255, 255, 255, 0.8);
	}

	.button-list {
		flex: 1;
	}

	.button-item {
		display: flex;
		align-items: center;
		background: rgba(255, 255, 255, 0.95);
		border-radius: 20rpx;
		padding: 30rpx;
		margin-bottom: 25rpx;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
		transition: all 0.3s ease;
	}

	.button-item:active {
		transform: scale(0.98);
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.15);
	}

	.button-icon {
		font-size: 48rpx;
		margin-right: 25rpx;
		width: 60rpx;
		text-align: center;
	}

	.button-content {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.button-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333333;
		margin-bottom: 8rpx;
	}

	.button-desc {
		font-size: 24rpx;
		color: #666666;
		line-height: 1.4;
	}

	.button-arrow {
		font-size: 32rpx;
		color: #999999;
		margin-left: 15rpx;
	}

	/* 通用弹窗遮罩 */
	.modal-mask {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 1000;
	}

	.modal-mask--front {
		z-index: 1001;
	}

	.qr-content {
		background: #FFFFFF;
		border-radius: 20rpx;
		padding: 40rpx;
		margin: 0 60rpx;
		max-width: 600rpx;
		width: 100%;
	}

	.qr-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 40rpx;
	}

	.qr-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333333;
	}

	.close-btn {
		font-size: 48rpx;
		color: #999999;
		line-height: 1;
	}

	.qr-image {
		width: 400rpx;
		height: 400rpx;
		background: #F5F5F5;
		border-radius: 15rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 30rpx;
		border: 2rpx dashed #CCCCCC;
	}

	.qr-placeholder {
		font-size: 28rpx;
		color: #999999;
	}

	.qr-tip {
		text-align: center;
		font-size: 24rpx;
		color: #666666;
		display: block;
	}

	.room-modal-panel {
		background: #ffffff;
		border-radius: 24rpx;
		padding: 40rpx 36rpx 36rpx;
		margin: 0 48rpx;
		width: 100%;
		max-width: 620rpx;
		box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.12);
	}

	.room-modal-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 16rpx;
	}

	.room-modal-title {
		font-size: 34rpx;
		font-weight: 600;
		color: #333333;
	}

	.room-modal-desc {
		font-size: 26rpx;
		color: #888888;
		line-height: 1.5;
		display: block;
		margin-bottom: 36rpx;
	}

	.room-code-input-wrap {
		background: #f5f6fa;
		border-radius: 16rpx;
		border: 2rpx solid #e8eaf0;
		padding: 8rpx 28rpx;
		margin-bottom: 40rpx;
	}

	.room-code-input {
		height: 96rpx;
		font-size: 48rpx;
		font-weight: 600;
		letter-spacing: 16rpx;
		text-align: center;
		color: #333333;
	}

	.room-code-placeholder {
		color: #c8ccd4;
		font-weight: 500;
		letter-spacing: 16rpx;
	}

	.room-modal-actions {
		display: flex;
		gap: 24rpx;
	}

	.room-btn {
		flex: 1;
		height: 88rpx;
		line-height: 88rpx;
		font-size: 30rpx;
		border-radius: 44rpx;
		text-align: center;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.room-btn-cancel {
		background: #f0f2f5;
		color: #666666;
	}

	.room-btn-primary {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: #ffffff;
		font-weight: 600;
	}

	.room-btn-primary:active {
		opacity: 0.92;
	}

	.room-btn-cancel:active {
		opacity: 0.88;
	}
</style>