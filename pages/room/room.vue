<template>
	<view class="container">
		<!-- 房间头部信息 -->
		<view class="room-header">
			<view class="room-info">
				<text class="room-title">房间 #{{roomCode}}</text>
				<text class="room-subtitle">{{ownerName}}的房间</text>
			</view>
			<view class="room-qr" v-if="isOwner && !gameStarted" @click="showRoomQR">
				<text class="qr-icon">📱</text>
				<text class="qr-text">邀请码</text>
			</view>
		</view>

		<!-- 玩家计分表格 -->
		<view class="score-table">
			<view class="table-header">
				<text class="header-player">玩家</text>
				<text class="header-score">得分</text>
			</view>

			<view class="table-body">
				<view v-for="player in players" :key="player._id" class="player-row"
					:class="{ 'is-current': player.userId === currentUserId }">
					<view class="player-info">
						<image class="player-avatar" :src="player.avatarUrl || '/static/default-avatar.png'"></image>
						<view class="player-details">
							<view class="player-name-line">
								<text class="player-name">{{player.nickName}}</text>
								<text class="online-tag" :class="isPlayerOnline(player) ? 'online' : 'offline'">
									{{ isPlayerOnline(player) ? '在线' : '离开' }}
								</text>
							</view>
							<text class="player-status" v-if="player.userId === ownerId">房主</text>
						</view>
					</view>

					<view class="player-score">
						<text class="score-number"
							:class="{ 'positive': player.score > 0, 'negative': player.score < 0 }">
							{{player.score > 0 ? '+' : ''}}{{player.score}}
						</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 房间控制按钮 -->
		<view class="room-controls">
			<button class="control-btn detail-btn" @click="showScoreDetail">
				<text class="btn-text">给分详情</text>
			</button>

			<button v-if="gameStarted" class="control-btn expense-control-btn" @click="openExpenseModal">
				<text class="btn-text">支出</text>
			</button>

			<button v-if="isOwner" class="control-btn" :class="gameStarted ? 'settle-btn' : 'start-btn'"
				@click="gameStarted ? settleRoom() : startGame()">
				<text class="btn-text">{{gameStarted ? '结算房间' : '开始游戏'}}</text>
			</button>
		</view>

		<view class="exit-row">
			<button class="exit-btn" @click="exitRoom">
				<text class="btn-text">退出房间</text>
			</button>
		</view>

		<!-- 房间二维码弹窗 -->
		<view class="qr-modal" v-if="showQRModal" @click="closeQRModal">
			<view class="qr-content" @click.stop>
				<view class="qr-header">
					<text class="qr-title">房间邀请</text>
					<text class="close-btn" @click="closeQRModal">×</text>
				</view>
				<view class="qr-image" >
					<image :src="qrcodeUrl" mode="widthFix" class="qrcode-img"></image>
				</view>
		<view class="qr-header" style="    display: flex;justify-content: center;font-size: 40rpx;">
			<text class="qr-title">房号:{{roomCode}}</text>
		</view>
				<text class="qr-tip">分享房间号给朋友，或点击下方按钮分享</text>
				<button class="share-btn" open-type="share">
					<text class="share-text">分享到微信</text>
				</button>
			</view>
		</view>

		<!-- 支出弹窗：列出除自己外的玩家；茶水费为公共支出（老板抽水） -->
		<view class="give-score-modal" v-if="showExpenseModal" @click="closeExpenseModal">
			<view class="give-score-content expense-modal-panel" @click.stop>
				<view class="give-score-header">
					<text class="give-score-title">支出</text>
					<text class="close-btn" @click="closeExpenseModal">×</text>
				</view>
				<text class="expense-modal-desc">向其他玩家加分（仅可加正分）；茶水费为公共支出，不对应具体收款玩家。</text>

				<scroll-view v-if="otherPlayers.length" scroll-y class="expense-scroll">
					<view v-for="p in otherPlayers" :key="p._id" class="expense-row">
						<view class="expense-row-head">
							<image class="expense-avatar" :src="p.avatarUrl || '/static/default-avatar.png'" />
							<view class="expense-name-wrap">
								<text class="expense-name">{{ p.nickName }}</text>
								<text class="online-tag small" :class="isPlayerOnline(p) ? 'online' : 'offline'">
									{{ isPlayerOnline(p) ? '在线' : '离开' }}
								</text>
								<text v-if="p.userId === ownerId" class="expense-badge">房主</text>
							</view>
						</view>
						<view class="expense-inputs">
							<view class="expense-field">
								<text class="expense-label">游戏分</text>
								<input class="expense-input" type="digit" :value="expenseDraftGame(p.userId)"
									placeholder="0" placeholder-class="expense-ph"
									@input="onExpenseGameInput(p.userId, $event)" />
							</view>
						</view>
					</view>
				</scroll-view>

				<view v-else class="expense-empty">
					<text class="expense-empty-text">房间内暂无其他玩家</text>
				</view>

				<view class="expense-row tea-row">
					<view class="expense-row-head">
						<view class="expense-avatar tea-avatar">🍵</view>
						<view class="expense-name-wrap">
							<text class="expense-name">茶水费（老板抽水）</text>
						</view>
					</view>
					<view class="expense-field">
						<text class="expense-label">积分</text>
						<input class="expense-input" type="digit" :value="teaFeeAmountStr"
							placeholder="0" placeholder-class="expense-ph" @input="onTeaFeeInput" />
					</view>
				</view>

				<button class="confirm-give-btn" @click="confirmExpense" :disabled="!canConfirmExpense">
					<text class="confirm-text">确认支出</text>
				</button>
			</view>
		</view>

		<!-- <view class="page">
		    <canvas
		      canvas-id="qrcode"
		      id="qrcode"
		      class="qrcode-canvas"
		      style="width: 200px; height: 200px;"
		    />
		  </view> -->
	</view>
</template>

<script>
	import CloudAPI from '@/utils/cloudapi.js'
	import UQRCode from 'uqrcodejs'
	export default {
		data() {
			return {
				text: 'https://uqrcode.cn/doc',
				qrcodeUrl: null,
				roomId: '',
				roomCode: '',
				mode: 'multi',
				isOwner: false, //是否房主
				ownerId: '', //房主ID
				ownerName: '',
				currentUserId: '',
				gameStarted: false,
				players: [],
				showQRModal: false,
				showExpenseModal: false,
				/** 支出弹窗：{ [userId]: { game: string } } */
				expenseByUserId: {},
				teaFeeAmountStr: '',
				scoreRecords: [],
				refreshTimer: null
			}
		},
		onLoad(options) {
			console.log('onload参数', options);
			this.roomId = options.roomId || '';
			this.roomCode = options.roomCode || '';

			this.initRoom();
		},
		onShow() {
			// 房间页面显示时刷新数据
			this.refreshRoomData();
			// 启动定时刷新
			this.startRefreshTimer();
		},
		onHide() {
			// 停止定时刷新
			this.stopRefreshTimer();
		},
		onUnload() {
			// 停止定时刷新
			this.stopRefreshTimer();
		},
		computed: {
			otherPlayers() {
				const me = this.currentUserId;
				return this.players.filter((p) => p.userId != null && String(p.userId) !== String(me));
			},
			canConfirmExpense() {
				const draft = this.expenseByUserId;
				for (const uid in draft) {
					const row = draft[uid];
					const g = parseInt(row.game, 10);
					if (Number.isFinite(g) && g >= 1) return true;
				}
				const tea = parseInt(this.teaFeeAmountStr, 10);
				if (Number.isFinite(tea) && tea >= 1) return true;
				return false;
			}
		},
		
	   async onShareAppMessage() { 
			const userInfo = await CloudAPI.getCurrentUser();
			return this.$share.onShareAppMessage(this.roomCode,userInfo);
		}, 
		onShareTimeline() {
			return this.$share.onShareTimeline();
		},
		methods: {
			async requestRoomData(url, data, errorText, successLog = '') {
				try {
					const res = await this.$http({ url, data });
					if (successLog) {
						console.log(successLog, res);
					}
					return res.data;
				} catch (error) {
					console.error(errorText, error);
					uni.showToast({
						title: error.message || errorText,
						icon: 'none'
					});
					return null;
				}
			},

			// 初始化房间
			async initRoom() {
				try {
					const user = await CloudAPI.getCurrentUser();
					if (!user) {
						uni.showToast({
							title: '请先登录',
							icon: 'none'
						});
						uni.navigateBack();
						return;
					}

					this.currentUserId = user.id;
					await this.loadRoomData();

					// 如果是房主且是第一次创建，显示邀请码
					// if (this.isOwner) {
					// 	setTimeout(() => {
					// 		this.drawQrcode(this.roomCode);
					// 		this.showRoomQR();
					// 	}, 1000);
					// }
				} catch (error) {
					console.error('初始化房间失败:', error);
					uni.showToast({
						title: '房间不存在',
						icon: 'none'
					});
					uni.navigateBack();
				}
			},
			// 加载房间数据
			async loadRoomData() {
				try {
					// 获取房间信息
					const roomInfo = await this.getRoomInfo(this.roomId);
					if (!roomInfo || !roomInfo._id) {
						throw new Error('房间信息无效');
					}
					// 获取房间玩家列表
					this.players = await this.getRoomPlayers(roomInfo._id);
					this.roomId = roomInfo._id

					this.ownerId = roomInfo.ownerId;
					this.ownerName = roomInfo.ownerName;
					this.gameStarted = roomInfo.gameStarted;
					this.mode = roomInfo.mode;

					this.isOwner = String(roomInfo.ownerId) === String(this.currentUserId);
					// 获取给分记录
					this.scoreRecords = await this.getScoreRecords(this.roomId);
				} catch (error) {
					console.error('加载房间数据失败:', error);
					throw error;
				}
			},

			/**
			 * 获取房间信息
			 */
			async getRoomInfo(roomId) {
				return this.requestRoomData(
					this.$api.dapaijifen.getRoomInfo,
					{ roomId },
					'获取房间信息失败',
					'获取房间信息返回值'
				);
			},

			/**
			 * 获取房间玩家列表
			 */
			async getRoomPlayers(roomId) {
				return this.requestRoomData(
					this.$api.dapaijifen.getRoomPlayers,
					{ roomId },
					'获取房间玩家失败',
					'获取房间玩家列表返回值'
				);
			},

			/**
			 * 获取给分记录
			 */
			async getScoreRecords(roomId) {
				return this.requestRoomData(
					this.$api.dapaijifen.getScoreRecords,
					{ roomId },
					'获取给分记录失败',
					'获取给分记录返回值'
				);
			},

			// 刷新房间数据
			async refreshRoomData() {
				try {
					await this.loadRoomData();
				} catch (error) {
					console.error('刷新房间数据失败:', error);
				}
			},

			// 启动定时刷新
			startRefreshTimer() {
				this.refreshTimer = setInterval(() => {
					this.refreshRoomData();
				}, 5000); // 每5秒刷新一次
			},

			// 停止定时刷新
			stopRefreshTimer() {
				if (this.refreshTimer) {
					clearInterval(this.refreshTimer);
					this.refreshTimer = null;
				}
			},

			// 开始游戏
			async startGame() {
				if (this.players.length < 2) {
					uni.showModal({
						title: '提示',
						content: '至少需要2名玩家才能开始游戏',
						showCancel: false
					});
					return;
				}

				uni.showModal({
					title: '确认',
					content: '确定开始游戏吗？游戏开始后将开始计分。',
					success: async (res) => {
						if (res.confirm) {
							try {
								await CloudAPI.startGame(this.roomId);
								this.gameStarted = true;
								uni.showToast({
									title: '游戏开始！',
									icon: 'success'
								});
							} catch (error) {
								console.error('开始游戏失败:', error);
								uni.showToast({
									title: '开始游戏失败', 
									icon: 'none'
								});
							}
						}
					}
				});
			},

			// 显示房间二维码
		async	showRoomQR() {
			await	this.getQrcode();
				this.showQRModal = true;
			},

			// 关闭二维码弹窗
			closeQRModal() {
				this.showQRModal = false;
			},

			// 仅用于展示在线状态，不影响任何业务逻辑
			isPlayerOnline(player) {
				return player && player.status === 'active';
			},

			expenseDraftGame(userId) {
				const row = this.expenseByUserId[userId];
				return row ? row.game : '';
			},

			openExpenseModal() {
				if (!this.gameStarted) return;
				if (!this.otherPlayers.length) {
					uni.showToast({
						title: '暂无其他玩家',
						icon: 'none'
					});
					return;
				}
				const draft = {};
				this.otherPlayers.forEach((p) => {
					draft[p.userId] = {
						game: ''
					};
				});
				this.expenseByUserId = draft;
				this.teaFeeAmountStr = '';
				this.showExpenseModal = true;
			},

			closeExpenseModal() {
				this.showExpenseModal = false;
				this.expenseByUserId = {};
				this.teaFeeAmountStr = '';
			},

			onExpenseGameInput(userId, e) {
				const raw = (e.detail.value || '').replace(/\D/g, '').slice(0, 6);
				const val = raw === '' ? '' : String(parseInt(raw, 10));
				if (!this.expenseByUserId[userId]) {
					this.$set(this.expenseByUserId, userId, {
						game: ''
					});
				}
				this.$set(this.expenseByUserId[userId], 'game', val);
			},

			onTeaFeeInput(e) {
				const raw = (e.detail.value || '').replace(/\D/g, '').slice(0, 6);
				this.teaFeeAmountStr = raw === '' ? '' : String(parseInt(raw, 10));
			},

			async confirmExpense() {
				const ops = [];
				for (const uid in this.expenseByUserId) {
					const row = this.expenseByUserId[uid];
					const gameScore = parseInt(row.game, 10);
					if (Number.isFinite(gameScore) && gameScore >= 1) {
						ops.push({
							userId: uid,
							amount: gameScore,
							scoreType: 'game'
						});
					}
				}

				const tea = parseInt(this.teaFeeAmountStr, 10);
				if (Number.isFinite(tea) && tea >= 1) {
					ops.push({
						userId: '',
						amount: tea,
						scoreType: 'tea'
					});
				}

				if (!ops.length) {
					uni.showToast({
						title: '请至少填写一项支出',
						icon: 'none'
					});
					return;
				}

				uni.showLoading({
					title: '提交中...'
				});

				try {
					for (const op of ops) {
						var res = await CloudAPI.giveScore(this.roomId, op.userId, op.amount, {
							scoreType: op.scoreType
						});
						console.log('支出结果',res);
					}

					uni.hideLoading();
					uni.showToast({
						title: '支出成功',
						icon: 'success'
					});

					await this.refreshRoomData();
					this.closeExpenseModal();
				} catch (error) {
					uni.hideLoading();
					console.error('支出失败:', error);
					uni.showToast({
						title: error.message || '支出失败',
						icon: 'none'
					});
				}
			},

			// 显示给分详情
			showScoreDetail() {
				if (this.scoreRecords.length === 0) {
					uni.showToast({
						title: '暂无给分记录',
						icon: 'none'
					});
					return;
				}

				uni.navigateTo({
					url: `/pages/room/detail?roomId=${this.roomId}&roomCode=${this.roomCode}&records=${encodeURIComponent(JSON.stringify(this.scoreRecords))}`
				});
			},

			// 退出房间（返回上一页）
			async exitRoom() {
				uni.showModal({
					title: '退出房间',
					content: '确定要离开房间吗？',
					success: async (res) => {
						if (res.confirm) {
							const result = await CloudAPI.exitRoom(this.roomId);
							console.log('退出房间结果', result);
							this.stopRefreshTimer();
							uni.navigateBack();
						}
					}
				});
			},

			// 结算房间
			settleRoom() {
				uni.showModal({
					title: '确认结算',
					content: '确定要结算房间吗？结算后房间将解散，分数将记录到历史中。',
					success: (res) => {
						if (res.confirm) {
							this.doSettleRoom();
						}
					}
				});
			},

			// 执行结算
			async doSettleRoom() {
				uni.showLoading({
					title: '结算中...'
				});

				try {
					var resul = await CloudAPI.settleGame(this.roomId);
					console.log('结算结果',resul); 
					uni.hideLoading();
					uni.showModal({
						title: '结算完成',
						content: '房间已结算，感谢游戏！', 
						showCancel: false,
						success: () => {
							uni.navigateBack();
						}
					});
				} catch (error) {
					uni.hideLoading();
					console.error('结算游戏失败:', error);
					uni.showToast({
						title: error.message || '结算失败',
						icon: 'none'
					});
				}
			},
			/**
			 * 绘制二维码
			 * @param {Object} content 二维码内容
			 */
			drawQrcode(content) {
				const qr = new UQRCode()
				qr.data = content
				qr.size = 200
				qr.make()
				const ctx = uni.createCanvasContext('qrcode', this)
				qr.canvasContext = ctx
				qr.drawCanvas()
			},
			
			async getQrcode(){
				uni.showLoading({
					title: '正在生成邀请码...'
				})
				const userInfo = await CloudAPI.getCurrentUser();
				var user_id = userInfo?userInfo.id:0;
				var roomCode = this.roomCode; 
				var scene = `${roomCode}_${user_id}`; //待传送的scene参数
				// this.showQRModal = true
				const Qrcode = await CloudAPI.getQrcode(scene);
				this.qrcodeUrl = Qrcode.qrcode_base64;
			}
		}
	}
</script>

<style scoped>
	.container {
		min-height: 100vh;
		background: #F5F5F5;
		padding: 30rpx;
		/* 为底部固定「退出」条留出空间，避免内容被挡住 */
		padding-bottom: calc(30rpx + 120rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(30rpx + 120rpx + env(safe-area-inset-bottom));
		box-sizing: border-box;
	}

	.room-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: #FFFFFF;
		border-radius: 20rpx;
		padding: 30rpx;
		margin-bottom: 30rpx;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
	}

	.room-info {
		flex: 1;
	}

	.room-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333333;
		display: block;
		margin-bottom: 8rpx;
	}

	.room-subtitle {
		font-size: 24rpx;
		color: #666666;
	}

	.room-qr {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 15rpx;
		background: #F8F9FF;
		border-radius: 15rpx;
		min-width: 120rpx;
	}

	.qr-icon {
		font-size: 32rpx;
		margin-bottom: 5rpx;
	}

	.qr-text {
		font-size: 22rpx;
		color: #007AFF;
	}

	.score-table {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin-bottom: 30rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
	}

	.table-header {
		display: flex;
		background: #F8F9FF;
		padding: 25rpx 30rpx;
		border-bottom: 1rpx solid #E5E5E5;
	}

	.header-player {
		flex: 2;
		font-size: 26rpx;
		font-weight: 600;
		color: #333333;
	}

	.header-score {
		flex: 1;
		text-align: right;
		font-size: 26rpx;
		font-weight: 600;
		color: #333333;
	}

	.table-body {
		padding: 0;
	}

	.player-row {
		display: flex;
		align-items: center;
		padding: 25rpx 30rpx;
		border-bottom: 1rpx solid #F0F0F0;
	}

	.player-row:last-child {
		border-bottom: none;
	}

	.player-row.is-current {
		background: #F0F8FF;
	}

	.player-info {
		flex: 2;
		display: flex;
		align-items: center;
	}

	.player-avatar {
		width: 60rpx;
		height: 60rpx;
		border-radius: 30rpx;
		margin-right: 20rpx;
		background: #F5F5F5;
	}

	.player-details {
		flex: 1;
	}

	.player-name-line {
		display: flex;
		align-items: center;
		gap: 10rpx;
	}

	.player-name {
		font-size: 28rpx;
		color: #333333;
		display: block;
		margin-bottom: 5rpx;
	}

	.online-tag {
		font-size: 20rpx;
		padding: 4rpx 10rpx;
		border-radius: 8rpx;
		line-height: 1;
	}

	.online-tag.small {
		font-size: 18rpx;
		padding: 4rpx 8rpx;
	}

	.online-tag.online {
		color: #237804;
		background: #f6ffed;
		border: 1rpx solid #b7eb8f;
	}

	.online-tag.offline {
		color: #8c8c8c;
		background: #fafafa;
		border: 1rpx solid #d9d9d9;
	}

	.player-status {
		font-size: 22rpx;
		color: #007AFF;
		background: #E8F4FF;
		padding: 4rpx 12rpx;
		border-radius: 10rpx;
	}

	.player-score {
		flex: 1;
		text-align: right;
	}

	.score-number {
		font-size: 32rpx;
		font-weight: 600;
		color: #666666;
	}

	.score-number.positive {
		color: #52C41A;
	}

	.score-number.negative {
		color: #FF4D4F;
	}

	.expense-control-btn {
		background: linear-gradient(135deg, #007aff, #5856d6);
		color: #ffffff;
	}

	.room-controls {
		display: flex;
		flex-wrap: wrap;
		gap: 20rpx;
	}

	.control-btn {
		flex: 1;
		height: 80rpx;
		border: none;
		border-radius: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 28rpx;
		font-weight: 600;
	}

	.detail-btn {
		background: #F8F9FF;
		color: #007AFF;
		border: 2rpx solid #007AFF;
	}

	.start-btn {
		background: linear-gradient(135deg, #52C41A, #73D13D);
		color: #FFFFFF;
	}

	.settle-btn {
		background: linear-gradient(135deg, #FF6B6B, #FF8E53);
		color: #FFFFFF;
	}

	.exit-row {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 100;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 20rpx 30rpx;
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
		background: #FFFFFF;
		box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.06);
		box-sizing: border-box;
	}

	.exit-btn {
		width: 420rpx;
		max-width: 80%;
		height: 80rpx;
		border: 2rpx solid #FFCCC7;
		border-radius: 20rpx;
		background: #FFFFFF;
		color: #FF4D4F;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 28rpx;
		font-weight: 600;
		margin: 0 auto;
	}

	.exit-btn::after {
		border: none;
	}

	.btn-text {
		color: inherit;
		font-size: inherit;
		font-weight: inherit;
	}

	/* 弹窗样式 */
	.qr-modal,
	.give-score-modal {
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

	.qr-content,
	.give-score-content {
		background: #FFFFFF;
		border-radius: 20rpx;
		padding: 40rpx;
		margin: 0 40rpx;
		max-width: 640rpx;
		width: 100%;
		box-sizing: border-box;
	}

	.expense-modal-panel {
		max-height: 85vh;
		display: flex;
		flex-direction: column;
	}

	.expense-modal-desc {
		font-size: 24rpx;
		color: #888888;
		line-height: 1.45;
		margin-bottom: 24rpx;
		display: block;
	}

	.expense-scroll {
		max-height: 52vh;
		margin-bottom: 28rpx;
		flex: 1;
		min-height: 200rpx;
	}

	.expense-row {
		padding: 24rpx 0;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.expense-row:last-child {
		border-bottom: none;
	}

	.expense-row-head {
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.expense-avatar {
		width: 56rpx;
		height: 56rpx;
		border-radius: 28rpx;
		margin-right: 16rpx;
		background: #f5f5f5;
	}

	.expense-name-wrap {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 12rpx;
	}

	.expense-name {
		font-size: 28rpx;
		font-weight: 600;
		color: #333333;
	}

	.expense-badge {
		font-size: 20rpx;
		color: #007aff;
		background: #e8f4ff;
		padding: 4rpx 10rpx;
		border-radius: 8rpx;
	}

	.expense-inputs {
		display: flex;
		gap: 20rpx;
	}

	.expense-field {
		flex: 1;
	}

	.tea-row {
		padding-top: 10rpx;
	}

	.tea-avatar {
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 28rpx;
		background: #fff7e6;
	}

	.expense-label {
		font-size: 22rpx;
		color: #666666;
		display: block;
		margin-bottom: 10rpx;
	}

	.expense-input {
		width: 100%;
		height: 72rpx;
		background: #f8f9ff;
		border: 2rpx solid #e5e5e5;
		border-radius: 12rpx;
		padding: 0 16rpx;
		font-size: 28rpx;
		color: #333333;
		text-align: center;
		box-sizing: border-box;
	}

	.expense-ph {
		color: #c8ccd4;
	}

	.expense-empty {
		padding: 60rpx 0;
		text-align: center;
	}

	.expense-empty-text {
		font-size: 26rpx;
		color: #999999;
	}

	.qr-header,
	.give-score-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 40rpx;
	}

	.expense-modal-panel .give-score-header {
		margin-bottom: 12rpx;
	}

	.qr-title,
	.give-score-title {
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
		width: 300rpx;
		height: 300rpx;
		background: #F5F5F5;
		border-radius: 15rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 30rpx;
		border: 2rpx dashed #CCCCCC;
	}

	.qr-code {
		font-size: 36rpx;
		font-weight: 600;
		color: #007AFF;
	}

	.qr-tip {
		text-align: center;
		font-size: 24rpx;
		color: #666666;
		display: block;
		margin-bottom: 30rpx;
	}

	.share-btn {
		width: 100%;
		height: 80rpx;
		background: #52C41A;
		border: none;
		border-radius: 15rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.share-text {
		color: #FFFFFF;
		font-size: 28rpx;
		font-weight: 600;
	}

	.confirm-give-btn {
		width: 100%;
		height: 80rpx;
		background: linear-gradient(135deg, #007AFF, #5856D6);
		border: none;
		border-radius: 15rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.confirm-give-btn[disabled] {
		background: #CCCCCC;
		opacity: 0.6;
	}

	.confirm-text {
		color: #FFFFFF;
		font-size: 28rpx;
		font-weight: 600;
	}
</style>