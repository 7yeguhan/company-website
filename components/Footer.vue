<template>
	<view class="footer">
		<view class="container">
			<view class="footer-grid">
				<!-- Company Info -->
				<view class="footer-col company-info">
					<view class="footer-logo">
						<image src="/static/logo.png" mode="aspectFit" class="logo-img"></image>
						<text class="logo-text">示例公司</text>
					</view>
					<view class="company-desc">
						我们是一家专注于技术创新的科技公司，致力于为客户提供高品质的产品和服务。通过不断探索和创新，我们努力为行业发展贡献力量，为客户创造更大价值。
					</view>
					<view class="social-links">
						<view class="social-item iconfont icon-wechat"></view>
						<view class="social-item iconfont icon-weibo"></view>
						<view class="social-item iconfont icon-qq"></view>
						<view class="social-item iconfont icon-email"></view>
					</view>
				</view>
				
				<!-- Quick Links -->
				<view class="footer-col quick-links">
					<view class="col-title">快速链接</view>
					<view class="link-list">
						<view class="link-item" v-for="(item, index) in links" :key="index" @click="navigateTo(item.path)">
							{{ item.name }}
						</view>
					</view>
				</view>
				
				<!-- Contact Info -->
				<view class="footer-col contact-info">
					<view class="col-title">联系方式</view>
					<view class="contact-list">
						<view class="contact-item">
							<text class="iconfont icon-location"></text>
							<text class="text">{{ contact.address }}</text>
						</view>
						<view class="contact-item">
							<text class="iconfont icon-phone"></text>
							<text class="text">{{ contact.phone }}</text>
						</view>
						<view class="contact-item">
							<text class="iconfont icon-email"></text>
							<text class="text">{{ contact.email }}</text>
						</view>
						<view class="contact-item">
							<text class="iconfont icon-web"></text>
							<text class="text">https://www.example.com</text>
						</view>
					</view>
				</view>
			</view>
			
			<view class="footer-bottom">
				<text>激活 Windows 转到“设置”以激活 Windows。</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'Footer',
		data() {
			return {
				links: [
					{ name: '首页', path: '/pages/index/index' },
					{ name: '公司简介', path: '/pages/profile/profile' },
					{ name: '新闻中心', path: '/pages/news/list' },
					{ name: '产品中心', path: '/pages/products/list' },
					{ name: '招贤纳士', path: '/pages/jobs/list' }
				],
				contact: {
					address: '北京市朝阳区某某大厦10层',
					phone: '010-12345678',
					email: 'contact@example.com'
				}
			};
		},
		created() {
			this.fetchContact();
		},
		methods: {
			async fetchContact() {
				const guanwan = uniCloud.importObject('guanwan');
				const res = await guanwan.getContact();
				if (res && res.company_name) {
					this.contact = res;
				}
			},
			navigateTo(url) {
				uni.navigateTo({ url });
			}
		}
	};
</script>

<style lang="scss" scoped>
	.footer {
		background-color: #f8f9fa;
		border-top: 1px solid #eee;
		padding: 100px 0 40px;
		color: $gw-text-main;

		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
		}

		.footer-grid {
			display: grid;
			grid-template-columns: 1.5fr 1fr 1.5fr;
			gap: 100px;
			margin-bottom: 80px;
		}

		.footer-logo {
			display: flex;
			align-items: center;
			margin-bottom: 30px;
			.logo-img {
				width: 40px;
				height: 40px;
				margin-right: 15px;
				background-color: $gw-primary;
				border-radius: 4px;
				padding: 5px;
			}
			.logo-text {
				font-size: 24px;
				font-weight: 600;
				letter-spacing: 1px;
			}
		}

		.company-desc {
			font-size: 15px;
			line-height: 1.8;
			color: $gw-text-sub;
			margin-bottom: 40px;
			max-width: 400px;
		}

		.social-links {
			display: flex;
			gap: 15px;
			.social-item {
				width: 40px;
				height: 40px;
				background-color: #e9ecef;
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;
				color: $gw-text-sub;
				cursor: pointer;
				transition: all 0.3s;
				font-size: 18px;
				&:hover {
					background-color: $gw-primary;
					color: #fff;
					transform: translateY(-5px);
				}
			}
		}

		.col-title {
			font-size: 18px;
			font-weight: 600;
			margin-bottom: 40px;
			color: $gw-text-main;
			letter-spacing: 1px;
		}

		.link-list {
			.link-item {
				font-size: 15px;
				margin-bottom: 18px;
				color: $gw-text-sub;
				cursor: pointer;
				transition: 0.3s;
				&:hover {
					color: $gw-primary;
					transform: translateX(5px);
				}
			}
		}

		.contact-list {
			.contact-item {
				display: flex;
				align-items: center;
				gap: 15px;
				margin-bottom: 25px;
				.iconfont {
					font-size: 18px;
					color: $gw-text-sub;
					width: 20px;
				}
				.text {
					font-size: 15px;
					color: $gw-text-sub;
				}
			}
		}

		.footer-bottom {
			padding-top: 40px;
			border-top: 1px solid #e9ecef;
			text-align: right;
			font-size: 13px;
			color: #adb5bd;
		}
	}

	@media screen and (max-width: 992px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 40px;
		}
		.footer-col.contact-info {
			grid-column: span 2;
		}
	}

	@media screen and (max-width: 768px) {
		.footer { padding: 60px 0 30px; }
		.footer-grid {
			grid-template-columns: 1fr;
			gap: 40px;
			margin-bottom: 40px;
		}
		.footer-col.contact-info {
			grid-column: span 1;
		}
	}
</style>
