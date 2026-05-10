export default {
	room:{
		room(options){
			uni.navigateTo({
				url: `/pages/room/room?roomId=${options._id}&roomCode=${options.roomCode}`
			});
		},
	}
}