<template>
	<view class="home-page">
		<NavBar />
		
		<!-- Hero Section -->
		<swiper class="hero-swiper" :indicator-dots="true" :autoplay="true" :interval="3000" :duration="500" circular>
			<swiper-item v-for="(banner, index) in banners" :key="index">
				<view class="swiper-item">
					<image class="hero-bg" :src="banner.image_url" mode="aspectFill"></image>
					<view class="container hero-container">
						<view class="hero-content">
							<view class="hero-title animate-up">{{ banner.title }}</view>
							<view class="hero-subtitle animate-up">{{ banner.subtitle }}</view>
							<view v-if="banner.link" class="hero-btn animate-up" @click="navigateTo(banner.link)">了解更多</view>
						</view>
					</view>
				</view>
			</swiper-item>
		</swiper>

		<!-- About Us Section -->
		<view class="section about-section">
			<view class="container">
				<view class="section-header">
					<view class="section-title">关于我们</view>
					<view class="section-subtitle">致力于为客户提供高品质的产品和服务</view>
				</view>
				<view class="about-content">
					<view class="about-text">{{ profile.intro || '我们是一家专注于提供高品质产品和服务的公司，拥有多年行业经验和专业团队。我们致力于通过创新和卓越的服务，为客户创造价值，成为行业领导者。' }}</view>
					<view class="about-btn" @click="navigateTo('/pages/profile/profile')">了解详细</view>
				</view>
				<view class="about-decoration"></view>
			</view>
		</view>

		<!-- Product Center Section -->
		<view class="section products-section gray-bg">
			<view class="container">
				<view class="section-header">
					<view class="section-title">产品中心</view>
					<view class="section-subtitle">我们的核心产品和解决方案</view>
				</view>
				
				<view class="product-grid">
					<view class="product-card" v-for="(item, index) in products" :key="index" @click="navigateTo('/pages/products/detail?id=' + item._id)">
						<view class="product-image">
							<image :src="item.image_url" mode="aspectFill"></image>
						</view>
						<view class="product-body">
							<view class="product-tag">{{ item.category || '核心技术' }}</view>
							<view class="product-name">{{ item.name }}</view>
							<view class="product-summary">{{ item.summary }}</view>
							<view class="product-more">了解更多 <text class="iconfont icon-arrow-right"></text></view>
						</view>
					</view>
				</view>
				
				<view class="view-all-wrapper">
					<view class="view-all-btn" @click="navigateTo('/pages/products/list')">查看全部产品</view>
				</view>
			</view>
		</view>

		<!-- News Center Section -->
		<view class="section news-section">
			<view class="container">
				<view class="section-header">
					<view class="section-title">新闻中心</view>
					<view class="section-subtitle">关注公司动态，获取最新资讯</view>
				</view>
				
				<view class="news-list">
					<view class="news-item" v-for="(item, index) in news" :key="index" @click="navigateTo('/pages/news/detail?id=' + item._id)">
						<view class="news-date">
							<text class="day">{{ formatDate(item.publish_date, 'DD') }}</text>
							<text class="month">{{ formatDate(item.publish_date, 'YYYY-MM') }}</text>
						</view>
						<view class="news-info">
							<view class="news-title">{{ item.title }}</view>
							<view class="news-summary">{{ item.summary }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- Contact Section -->
		<view class="section contact-section gray-bg">
			<view class="container">
				<view class="section-header">
					<view class="section-title">联系我们</view>
					<view class="section-subtitle">欢迎随时与我们取得联系</view>
				</view>
				
				<view class="contact-content">
					<view class="contact-info">
						<view class="contact-item">
							<view class="contact-icon iconfont icon-location"></view>
							<view class="contact-text">{{ contact.address || '北京市朝阳区某某大厦10层' }}</view>
						</view>
						<view class="contact-item">
							<view class="contact-icon iconfont icon-phone"></view>
							<view class="contact-text">{{ contact.phone || '010-12345678' }}</view>
						</view>
						<view class="contact-item">
							<view class="contact-icon iconfont icon-email"></view>
							<view class="contact-text">{{ contact.email || 'contact@example.com' }}</view>
						</view>
					</view>
					<view class="contact-btn" @click="navigateTo('/pages/contact/index')">联系我们</view>
				</view>
			</view>
		</view>

		<Footer />
	</view>
</template>

<script>
	import NavBar from '@/components/NavBar.vue';
	import Footer from '@/components/Footer.vue';

	export default {
		components: {
			NavBar,
			Footer
		},
		data() {
			return {
				banners: [],
				profile: {},
				products: [],
				news: [],
				contact: {}
			};
		},
		onLoad() {
			this.fetchHomeData();
		},
		methods: {
			async fetchHomeData() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					const res = await guanwan.getHomeData();
					if (res) {
						this.banners = res.banners || [];
						this.profile = res.profile || {};
						this.products = res.products || [];
						this.news = res.news || [];
						this.contact = res.contact || {};
					}
					// 单独获取联系信息
					const contactRes = await guanwan.getContact();
					if (contactRes) {
						this.contact = contactRes;
					}
				} catch (e) {
					console.error('获取首页数据失败', e);
				}
			},
			navigateTo(url) {
				uni.navigateTo({ url });
			},
			formatDate(timestamp, format) {
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = (date.getMonth() + 1).toString().padStart(2, '0');
				const day = date.getDate().toString().padStart(2, '0');
				if (format === 'DD') return day;
				if (format === 'YYYY-MM') return `${year}-${month}`;
				return `${year}-${month}-${day}`;
			}
		}
	};
</script>

<style lang="scss" scoped>
	.home-page {
		min-height: 100vh;
		background-color: $gw-white;
		padding-top: $gw-header-height;
	}

	.container {
		width: 100%;
		max-width: $gw-container-width;
		margin: 0 auto;
		padding: 0 20px;
	}

	.section {
		padding: 100px 0;
	}

	.gray-bg {
		background-color: $gw-gray;
	}

	/* Section Header */
	.section-header {
		text-align: center;
		margin-bottom: 80px;
		.section-title {
			font-size: 40px;
			font-weight: 500;
			color: $gw-text-main;
			margin-bottom: 20px;
		}
		.section-subtitle {
			font-size: 16px;
			color: $gw-text-sub;
			letter-spacing: 1px;
			opacity: 0.8;
		}
	}

	/* Hero Swiper */
	.hero-swiper {
		height: 600px; /* 设置合适的高度 */

		::v-deep .uni-swiper-dot {
			width: 8px;
			height: 8px;
			background-color: rgba(255,255,255,0.5);
		}
		::v-deep .uni-swiper-dot-active {
			background-color: $gw-white;
			width: 20px;
			border-radius: 4px;
		}

		.swiper-item {
			position: relative;
			display: flex;
			align-items: center;
			justify-content: center;
			text-align: center;
			overflow: hidden;
			height: 100%; /* 确保swiper-item高度100% */
			
			&::after {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background: linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.2));
				z-index: 2;
			}
		}

		.hero-bg {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			z-index: 1;
			object-fit: cover; /* 确保图片充满容器 */
		}

		.hero-container {
			position: relative;
			z-index: 3;
		}

		.hero-content {
			color: $gw-white;
			max-width: 800px;
			margin: 0 auto;
		}

		.hero-title {
			font-size: 56px;
			font-weight: 600;
			margin-bottom: 20px;
			text-shadow: 0 2px 10px rgba(0,0,0,0.3);
		}

		.hero-subtitle {
			font-size: 22px;
			margin-bottom: 40px;
			opacity: 0.9;
			text-shadow: 0 1px 5px rgba(0,0,0,0.3);
		}

		.hero-btn {
			display: inline-block;
			background-color: $gw-primary;
			color: $gw-white;
			padding: 16px 36px;
			border-radius: $uni-border-radius-lg;
			font-size: 18px;
			font-weight: 500;
			cursor: pointer;
			transition: all 0.3s;
			box-shadow: 0 5px 20px rgba(24, 160, 88, 0.3);
			&:hover {
				background-color: darken($gw-primary, 10%);
				transform: translateY(-2px);
				box-shadow: 0 8px 25px rgba(24, 160, 88, 0.4);
			}
		}
		
		.animate-up {
			animation: fadeInUp 0.8s ease-out forwards;
			opacity: 0;
		}

		@keyframes fadeInUp {
			from {
				opacity: 0;
				transform: translateY(30px);
			}
			to {
				opacity: 1;
				transform: translateY(0);
			}
		}
	}

	/* About Us Section */
	.about-section {
		position: relative;
		border-bottom: 2px solid #f0f0f0;
		padding: 60px 0; /* 减少padding */
		
		.about-content {
			text-align: center;
			margin-top: 20px;
			margin-bottom: 40px;
		}
		
		.about-text {
			font-size: 16px;
			color: $gw-text-sub;
			line-height: 1.8;
			max-width: 800px;
			margin: 0 auto 20px;
		}
		
		.about-btn {
			display: inline-block;
			padding: 14px 40px;
			border: 1px solid $gw-primary;
			border-radius: 40px;
			color: $gw-primary;
			font-size: 15px;
			font-weight: 500;
			cursor: pointer;
			transition: all 0.3s;
			
			&:hover {
				background-color: $gw-primary;
				color: $gw-white;
				box-shadow: 0 10px 25px rgba(24, 160, 88, 0.2);
			}
		}
		
		.about-decoration {
			width: 200px;
			height: 4px;
			background-color: $gw-primary;
			position: absolute;
			bottom: -2px;
			left: 50%;
			transform: translateX(-50%);
		}
	}

	/* Product Grid */
	.product-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
		margin-bottom: 80px;
		
		.product-card {
			background-color: $gw-white;
			border-radius: 16px;
			overflow: hidden;
			box-shadow: 0 20px 50px rgba(0,0,0,0.04);
			transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
			cursor: pointer;
			border: 1px solid #f5f5f5;
			
			&:hover {
				transform: translateY(-15px);
				box-shadow: 0 30px 70px rgba(0,0,0,0.12);
				border-color: rgba(24, 160, 88, 0.1);
			}
			
			.product-image {
				width: 100%;
				height: 240px;
				overflow: hidden;
				image {
					width: 100%;
					height: 100%;
					transition: transform 0.6s;
				}
			}
			
			&:hover .product-image image {
				transform: scale(1.1);
			}
			
			.product-body {
				padding: 35px;
				.product-tag {
					display: inline-block;
					padding: 5px 15px;
					background-color: #f0fdf4;
					color: $gw-primary;
					font-size: 12px;
					border-radius: 6px;
					margin-bottom: 20px;
					font-weight: 500;
				}
				.product-name {
					font-size: 22px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 18px;
				}
				.product-summary {
					font-size: 15px;
					color: $gw-text-sub;
					line-height: 1.7;
					margin-bottom: 30px;
					height: 50px;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
				.product-more {
					font-size: 15px;
					color: $gw-text-main;
					font-weight: 500;
					display: flex;
					align-items: center;
					gap: 8px;
					transition: 0.3s;
					&:after {
						content: "→";
						transition: 0.3s;
					}
					&:hover {
						color: $gw-primary;
						&:after { transform: translateX(5px); }
					}
				}
			}
		}
	}

	.view-all-wrapper {
		display: flex;
		justify-content: center;
		.view-all-btn {
			padding: 14px 50px;
			border: 1px solid #e0e0e0;
			border-radius: 40px;
			color: $gw-text-main;
			font-size: 15px;
			font-weight: 500;
			cursor: pointer;
			transition: all 0.3s;
			background-color: $gw-white;
			&:hover {
				background-color: $gw-primary;
				color: $gw-white;
				border-color: $gw-primary;
				box-shadow: 0 10px 25px rgba(24, 160, 88, 0.2);
			}
		}
	}

	/* News Section */
	.news-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 30px;
		
		.news-item {
			display: flex;
			gap: 30px;
			padding: 30px;
			background-color: $gw-white;
			border-radius: 16px;
			transition: all 0.3s;
			cursor: pointer;
			border: 1px solid #f5f5f5;
			
			&:hover {
				background-color: #fafafa;
				transform: scale(1.02);
				border-color: rgba(24, 160, 88, 0.1);
			}
			
			.news-date {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				min-width: 110px;
				height: 110px;
				background-color: #f8f9fa;
				border-radius: 12px;
				transition: 0.3s;
				
				.day {
					font-size: 32px;
					font-weight: bold;
					color: $gw-primary;
				}
				.month {
					font-size: 13px;
					color: $gw-text-sub;
					margin-top: 5px;
				}
			}
			
			&:hover .news-date {
				background-color: $gw-primary;
				.day, .month { color: #fff; }
			}
			
			.news-info {
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: center;
				
				.news-title {
					font-size: 20px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 12px;
					line-height: 1.4;
				}
				.news-summary {
					font-size: 14px;
					color: $gw-text-sub;
					line-height: 1.6;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
			}
		}
	}

	@media screen and (max-width: 1024px) {
		.product-grid { grid-template-columns: repeat(2, 1fr); }
		.news-list { grid-template-columns: 1fr; }
	}

	/* Contact Section */
	.contact-section {
		.contact-content {
			text-align: center;
			max-width: 800px;
			margin: 0 auto;
			
			.contact-info {
				display: grid;
				grid-template-columns: repeat(3, 1fr);
				gap: 40px;
				margin-bottom: 60px;
				
				.contact-item {
					display: flex;
					flex-direction: column;
					align-items: center;
					gap: 15px;
					
					.contact-icon {
						font-size: 32px;
						color: $gw-primary;
						width: 60px;
						height: 60px;
						background-color: #f0fdf4;
						border-radius: 50%;
						display: flex;
						align-items: center;
						justify-content: center;
					}
					
					.contact-text {
						font-size: 15px;
						color: $gw-text-sub;
						line-height: 1.6;
					}
				}
			}
			
			.contact-btn {
				display: inline-block;
				padding: 14px 50px;
				background-color: $gw-primary;
				color: $gw-white;
				border-radius: 40px;
				font-size: 15px;
				font-weight: 500;
				cursor: pointer;
				transition: all 0.3s;
				box-shadow: 0 10px 25px rgba(24, 160, 88, 0.2);
				
				&:hover {
					background-color: darken($gw-primary, 10%);
					transform: translateY(-2px);
					box-shadow: 0 15px 30px rgba(24, 160, 88, 0.3);
				}
			}
		}
	}

	@media screen and (max-width: 768px) {
		.hero-section { height: 450px; }
		.hero-content .hero-title { font-size: 36px; }
		.hero-content .hero-subtitle { font-size: 18px; }
		.section { padding: 60px 0; }
		.product-grid { grid-template-columns: 1fr; }
		.section-header .section-title { font-size: 28px; }
		.contact-content .contact-info {
			grid-template-columns: 1fr;
			gap: 30px;
		}
	}
</style>
