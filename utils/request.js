// import {
// 	apiUrl
// } from "./config.js"
import {
	API_URL
} from '@/env'
// import store from "@/store/index.js"
// import qs from './qs'
// import {getRefresh} from "@/api/api.js" 
const request = {};
/**
 * 接口请求
 * @param url 接口地址
 * @param method 请求方法 [get,post,put]  
 * @param data 参数  
 */
const httprequest = (options) => {
	let header = {
		...options.header
	};
	header = handleHeader(header);
	if (options.method == 'post') {
		header['content-type'] = 'application/x-www-form-urlencoded'
	}
	let data = options.data ? options.data : {};
	let token = uni.getStorageSync('token');
	data.token = token;
	header['token'] = token;
	let url = API_URL + options.url.url
	//如果需要登录,但是没有token,就报错 
	if (options.url.auth && !token) {
		console.log('请求之前拦截, 需要登录');
		return new Promise((success, error) => {
			login();
			error('网络请求拦截,请登录');
		})
	}
	// 请求之前拦截结束
	if (options.showLoad) {
		uni.showLoading({
			title: '加载中...',
		})
	}

	return new Promise((resolve, reject) => {
		uni.request({
			url: url,
			method: options.url.method,
			data: data,
			header,
			success: (res) => {
				if (res.statusCode !== 200) {
					const data = res.data
					if (res.statusCode == '400' || res.statusCode == '500') {
						uni.hideLoading()
						uni.showModal({
							title: '提示',
							content: '网络繁忙,请稍后重试',
							success(res) {}
						})
					}
					if (res.statusCode == '401' || res.data.code == 1001) {
						uni.removeStorageSync('token')
						login();
					}
					return reject(res)
				}
				const result = res.data
				const code = result.code
				const msg = res.data.msg + '';
				if (code == 1001) {
					uni.removeStorageSync('token')
					uni.showModal({
						title: '提示',
						content: '登录异常,请重新登录',
						success(res) {
							login();
						}
					})
				} else if (code !== 1) {  
					uni.showToast({  
						title: msg,  
						icon: 'none',      
						duration: 2000
					})   
				} else {        
					resolve(res.data);      
				}      
			},  
			fail(data) {   
				console.log("--------")   
				console.log(data)   
			},  
			complete() {        
				uni.hideLoading({noConflict:true}) //里面的参数,是解决一闪而过的问题   
			}          
		})    
	})
}

function login() {
	uni.showToast({
		title: '请登录',
		icon: 'none',
		duration: 2000
	})
	// store.commit('set_show_login', true)
	uni.hideLoading()
}

function handleHeader(header) {
	let usertoken = uni.getStorageSync('token')
	if (usertoken) {
		header.Authorization = 'Bearer ' + usertoken
	}
	return header
}

function handleData(props) {
	let data = props;
	return data
}
export default httprequest;