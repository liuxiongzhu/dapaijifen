export default {
	set_current_city(state, current_city) {
		console.log('触发了mutations的set_current_city', current_city);
		state.current_city = current_city;
		uni.setStorage({
			key: 'current_city',
			data: current_city
		})
	},
	set_position(state, position) {
		console.log('触发了mutations的set_postion', position);
		state.position = position;
		uni.setStorage({
			key: 'position',
			data: position
		})
	},
	set_base_config(state, base_config) {
		console.log('触发了mutations的set_base_config', base_config); 
		state.base_config = base_config;
		uni.setStorageSync('base_config',base_config);
	},

	set_show_login(state, show_login) {
		state.show_login = show_login;
	},
	
	
	set_current_user(state, user) {
		state.user = user;
		uni.setStorageSync('current_user',user);
		// uni.setStorage({
		// 	key: 'user',
		// 	data: user
		// })
	},
	add_shop_cart(state, goods) {
		if(!state.shop_cart[goods.id]){
			state.shop_cart[goods.id] = {};
			if(!state.shop_cart[goods.id]['nums']){
				state.shop_cart[goods.id]['nums'] = 1;
			}
			state.shop_cart[goods.id]['selected']=true;
		}
		state.shop_cart[goods.id]['data'] = goods;
		return console.log('触发mutations新增购物车',goods);
	},
	del_shop_cart(state, goods) {
		return console.log('触发mutations删除购物车',goods);
	}, 
	set_shop_cart(state, data) {
		if(!state.shop_cart[goods.id]){
			state.shop_cart[goods.id] = {};
		}
		state.shop_cart[goods.id]= data;
		return console.log('触发mutations设置购物车',state.shop_cart);
	}, 
}