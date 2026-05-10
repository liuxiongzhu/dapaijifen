var page = '/pages/index/index';
export default {
	/**
	 * 微信分享：分享给好友/群
	 * @param {string|number} roomCode 房间号
	 * @param {object} userInfo 用户信息
	 * @param {string} path 分享跳转路径
	 * @returns {object} 分享配置
	 */
	onShareAppMessage(roomCode = '', userInfo = {}, path = '') {
		// 基础配置
		const DEFAULT_PATH = '/pages/index/index';
		const SHARE_IMAGE = '/static/share_logo.png';
		const {
			id: userId = 0,
			nickname = ''
		} = userInfo;

		// 🔥 核心：自动判断 无房号/有房号 文案
		let shareTitle;
		if (!roomCode) {
			// 【首页空房号】通用分享文案
			shareTitle = '胡了打牌｜打牌麻将分数统计神器，一键记账免广告，好友约牌超方便！';
		} else {
			// 【有房号】邀请分享文案
			shareTitle = `${nickname}邀请你进入房号:${roomCode}，一键记账轻松打牌！`;
		}

		// 拼接参数
		const scene = `${roomCode}_${userId}`;
		console.log('✅ 分享好友参数：', scene);

		return {
			title: shareTitle,
			path: `${path || DEFAULT_PATH}?scene=${scene}`,
			imageUrl: SHARE_IMAGE
		};
	},
	/**
	 * 分享到朋友圈
	 * @param {string|number} roomCode 房间号
	 * @param {number} userId 分享人ID
	 * @param {string} path 仅兼容参数，朋友圈不生效
	 * @param {string} preTitle 标题前缀
	 * @returns {object} 朋友圈分享配置
	 */
	onShareTimeline(roomCode = '', userId = 0, path = '', preTitle = '') {
		// 1. 常量配置（统一管理，方便修改）
		const BASE_TITLE = '打牌麻将分数统计神器，一键记账，轻松打牌免广告！';
		const SHARE_IMAGE = '/static/share_logo.png';

		// 2. 拼接完整标题（支持前缀）
		const shareTitle = preTitle + BASE_TITLE;

		// 3. 拼接分享参数
		const scene = `${roomCode}_${userId}`;
		console.log('✅ 分享朋友圈参数：', scene);

		// ==================== 核心：朋友圈仅支持 query，不支持 path！====================
		return {
			title: shareTitle,
			query: `scene=${scene}`, // 朋友圈固定用 query 传参
			imageUrl: SHARE_IMAGE
		};
	}
};