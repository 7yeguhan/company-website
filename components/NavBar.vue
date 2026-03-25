<template>
	<view class="nav-bar">
		<view class="container">
			<view class="logo" @click="goToHome">
				<image src="/static/logo.png" mode="aspectFit"></image>
				<text class="logo-text">示例公司</text>
			</view>
			<view class="menu" :class="{ 'menu-active': isMenuOpen }">
				<view class="menu-item" v-for="(item, index) in menuList" :key="index" :class="{ active: currentPath === item.path }" @click="navigateTo(item.path)">
					{{ item.name }}
				</view>
			</view>
			<view class="mobile-toggle" @click="toggleMenu">
				<view class="bar"></view>
				<view class="bar"></view>
				<view class="bar"></view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'NavBar',
		data() {
			return {
				isMenuOpen: false,
				menuList: [
					{ name: '首页', path: '/pages/index/index' },
					{ name: '公司简介', path: '/pages/profile/profile' },
					{ name: '新闻中心', path: '/pages/news/list' },
					{ name: '产品中心', path: '/pages/products/list' },
					{ name: '招贤纳士', path: '/pages/jobs/list' },
					{ name: '联系我们', path: '/pages/contact/contact' }
				],
				currentPath: ''
			};
		},
		created() {
			const pages = getCurrentPages();
			if (pages.length > 0) {
				const currentPage = pages[pages.length - 1];
				this.currentPath = '/' + currentPage.route;
			}
		},
		methods: {
			goToHome() {
				uni.reLaunch({ url: '/pages/index/index' });
			},
			navigateTo(url) {
				uni.navigateTo({ url });
				this.isMenuOpen = false;
			},
			toggleMenu() {
				this.isMenuOpen = !this.isMenuOpen;
			}
		}
	};
</script>

<style lang="scss" scoped>
	.nav-bar {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		z-index: 1000;
		background-color: $gw-white;
		height: $gw-header-height;
		display: flex;
		align-items: center;
		box-shadow: 0 2px 10px rgba(0,0,0,0.02);

		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
			display: flex;
			justify-content: space-between;
			align-items: center;
		}

		.logo {
			display: flex;
			align-items: center;
			cursor: pointer;
			image {
				width: 32px;
				height: 32px;
				margin-right: 12px;
			}
			.logo-text {
				font-size: 22px;
				font-weight: bold;
				color: $gw-text-main;
			}
		}

		.menu {
			display: flex;
			gap: 35px;

			.menu-item {
				font-size: 15px;
				font-weight: 500;
				color: $gw-text-main;
				cursor: pointer;
				transition: all 0.3s;
				padding: 10px 0;
				position: relative;

				&:hover, &.active {
					color: $gw-primary;
				}

				&.active {
					&::after {
						content: '';
						position: absolute;
						bottom: 0;
						left: 0;
						width: 100%;
						height: 2px;
						background-color: $gw-primary;
					}
				}
			}
		}

		.mobile-toggle {
			display: none;
			flex-direction: column;
			gap: 6px;
			cursor: pointer;
			.bar {
				width: 28px;
				height: 2px;
				background-color: $gw-text-main;
				transition: 0.3s;
			}
		}

		@media screen and (max-width: 992px) {
			.menu {
				display: none;
				position: fixed;
				top: $gw-header-height;
				left: 0;
				width: 100%;
				height: calc(100vh - #{$gw-header-height});
				background-color: $gw-white;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				gap: 30px;
				z-index: 999;

				&.menu-active {
					display: flex;
				}

				.menu-item {
					font-size: 18px;
					&.active::after {
						bottom: -5px;
					}
				}
			}

			.mobile-toggle {
				display: flex;
			}
		}
	}
</style>
