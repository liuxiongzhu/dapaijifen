export default {
	//公共接口
	common: {
		upload: {
		},
			url: "common/upload",
			auth: true, //是否鉴权
			method: "POST",
			// desc: '上传图片',
		getQrcode:{
			url: "dapaijifen/getQrcode",
			auth: false, //是否鉴权
			method: "POST",
			// desc: '上传图片',
		}
	},

	//用户
	user: {
		//小程序登录
		wechatMiniProGramLogin: {
			url: "user/wechatMiniProGramLogin",
			auth: false, //是否鉴权
			method: "POST",
			// desc: '上传图片',
		},
		uploadAvatar: {
			url: "user/uploadAvatar",
			auth: true, //是否鉴权 
			method: "POST",
			// desc: '上传图片',
		},
		saveProfile: {
			url: "user/saveProfile",
			auth: true, //是否鉴权 
			method: "POST",
			// desc: '保存用户资料',
		}
	},
	//打牌计分工具
	dapaijifen: {
			//获取用户游戏汇总信息
			getGameInfo: {
				url: "dapaijifen/getGameInfo",
				auth: false, //是否鉴权
				method: "POST",
				// desc: '获取用户游戏汇总信息',
			},
		userPlayingGame: {
			url: "dapaijifen/userPlayingGame",
			auth: true, //是否鉴权
			method: "post",
			//'获取用户当前进行中的游戏',
		},
		createRoom: {
			url: "dapaijifen/createRoom",
			auth: true, //是否鉴权
			method: "post",
			// desc: '创建房间',
		},
		joinRoom: {
			url: "dapaijifen/joinRoom",
			auth: true, //是否鉴权
			method: "post",
			// desc: '加入房间',
		},
		getRoomInfo: {
			url: "dapaijifen/getRoomInfo",
			auth: true, //是否鉴权
			method: "post",
			// desc: '获取房间信息',
		},

		getRoomPlayers: {
			url: "dapaijifen/getRoomPlayers",
			auth: true, //是否鉴权
			method: "get",
			// desc: '获取房间玩家列表',
		},
		startGame: {
			url: "dapaijifen/startGame",
			auth: true, //是否鉴权
			method: "get",
			// desc: '开始游戏',
		},
		exitRoom: {
			url: "dapaijifen/exitRoom",
			auth: true, //是否鉴权 
			method: "get",
			// desc: '退出房间',
		},
		giveScore:{
			url: "dapaijifen/giveScore",
			auth: true, //是否鉴权
			method: "post",
			// desc: '退出游戏',
		},

		getScoreRecords: {
			url: "dapaijifen/getScoreRecords",
			auth: true, //是否鉴权
			method: "post",
			// desc: '获取给分记录',
		},
		settleGame:{
			url: "dapaijifen/settleGame",
			auth: true, //是否鉴权
			method: "post",
			// desc: '结算游戏',
		},
		getUserGameHistory:{
			url: "dapaijifen/getUserGameHistory",
			auth: true, //是否鉴权
			method: "post",
			// desc: '结算游戏',
		},
		
		
	}
}