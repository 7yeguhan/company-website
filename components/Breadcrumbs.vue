<template>
	<view class="breadcrumbs-container">
		<!-- Combined Hero and Breadcrumb Section -->
		<view class="page-hero" v-if="!simple" :style="{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : '' }">
			<view class="hero-overlay"></view>
			<view class="container">
				<!-- Path Navigation Bar -->
				<view class="breadcrumb-nav">
					<view class="breadcrumb-item" @click="goToHome">首页</view>
					<view class="breadcrumb-separator">></view>
					<view class="breadcrumb-item active">{{ title }}</view>
				</view>
				
				<!-- Hero Content -->
				<view class="hero-content">
					<view class="hero-title">{{ title }}</view>
					<view class="hero-subtitle" v-if="subtitle">{{ subtitle }}</view>
				</view>
			</view>
		</view>

		<!-- Simple Breadcrumb Bar -->
		<view class="breadcrumb-bar" v-if="simple">
			<view class="container">
				<view class="breadcrumb-nav">
					<view class="breadcrumb-item" @click="goToHome">首页</view>
					<view class="breadcrumb-separator">></view>
					<view class="breadcrumb-item active">{{ title }}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'Breadcrumbs',
		props: {
		title: {
			type: String,
			default: ''
		},
		subtitle: {
			type: String,
			default: ''
		},
		simple: {
			type: Boolean,
			default: false
		},
		backgroundImage: {
			type: String,
			default: ''
		}
	},
		methods: {
			goToHome() {
				uni.reLaunch({ url: '/pages/index/index' });
			}
		}
	};
</script>

<style lang="scss" scoped>
	.breadcrumbs-container {
		margin-top: $gw-header-height;
	}

	/* Hero Banner Styles */
	.page-hero {
		background-color: $gw-hero-blue;
		padding: 40px 0;
		color: $gw-white;

		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
		}

		.breadcrumb-nav {
			display: flex;
			align-items: center;
			gap: 8px;
			margin-bottom: 20px;
		}

		.breadcrumb-item {
			font-size: 13px;
			color: rgba(255, 255, 255, 0.8);
			cursor: pointer;
			transition: color 0.3s;
			&:hover {
				color: $gw-white;
			}
			&.active {
				color: $gw-white;
				cursor: default;
				font-weight: 500;
			}
		}

		.breadcrumb-separator {
			font-size: 12px;
			color: rgba(255, 255, 255, 0.6);
			margin: 0 4px;
		}

		.hero-content {
			text-align: center;
		}

		.hero-title {
			font-size: 42px;
			font-weight: 600;
			margin-bottom: 15px;
			letter-spacing: 2px;
		}

		.hero-subtitle {
			font-size: 18px;
			opacity: 0.9;
			max-width: 600px;
			margin: 0 auto;
			font-weight: 300;
			letter-spacing: 1px;
		}
	}

	/* Path Bar Styles */
	.breadcrumb-bar {
		background-color: $gw-hero-blue;
		padding: 12px 0;
		color: $gw-white;

		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
		}

		.breadcrumb-nav {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		.breadcrumb-item {
			font-size: 13px;
			color: rgba(255, 255, 255, 0.8);
			cursor: pointer;
			transition: color 0.3s;
			&:hover {
				color: $gw-white;
			}
			&.active {
				color: $gw-white;
				cursor: default;
				font-weight: 500;
			}
		}

		.breadcrumb-separator {
			font-size: 12px;
			color: rgba(255, 255, 255, 0.6);
			margin: 0 4px;
		}
	}

	@media screen and (max-width: 768px) {
		.page-hero {
			padding: 30px 0;
			.hero-title {
				font-size: 32px;
			}
			.hero-subtitle {
				font-size: 15px;
			}
		}
	}
</style>
