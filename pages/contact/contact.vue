<template>
	<view class="contact-page">
		<NavBar />
		<Breadcrumbs title="联系我们" subtitle="如有任何疑问或合作意向，请随时与我们联系。" />
		
		<view class="content-section">
			<view class="container">
				<view class="contact-grid">
					<view class="contact-info">
						<view class="info-card">
							<view class="info-item">
								<view class="icon-box">
									<text class="iconfont icon-location"></text>
								</view>
								<view class="info-content">
									<view class="info-label">公司总部</view>
									<view class="info-value">{{ contact.company_name }}</view>
									<view class="info-sub">{{ contact.address }}</view>
								</view>
							</view>
							
							<view class="info-item">
								<view class="icon-box">
									<text class="iconfont icon-phone"></text>
								</view>
								<view class="info-content">
									<view class="info-label">联系电话</view>
									<view class="info-value">{{ contact.phone }}</view>
								</view>
							</view>
							
							<view class="info-item">
								<view class="icon-box">
									<text class="iconfont icon-email"></text>
								</view>
								<view class="info-content">
									<view class="info-label">电子邮箱</view>
									<view class="info-value">{{ contact.email }}</view>
								</view>
							</view>
						</view>
						
						<view class="qrcode-section" v-if="contact.qrcode_url">
							<view class="qrcode-box">
								<image :src="contact.qrcode_url" mode="widthFix" class="qrcode-img"></image>
								<text>官方微信</text>
							</view>
						</view>
					</view>
					
					<view class="contact-form-container">
						<view class="form-card">
							<view class="form-row">
								<view class="form-group">
									<input type="text" placeholder="您的姓名" class="form-input" />
								</view>
								<view class="form-group">
									<input type="text" placeholder="您的邮箱" class="form-input" />
								</view>
							</view>
							<view class="form-group">
								<input type="text" placeholder="您的电话" class="form-input" />
							</view>
							<view class="form-group">
								<textarea placeholder="您的消息" class="form-textarea"></textarea>
							</view>
							<view class="form-btn" @click="submitForm">发送消息</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<Footer />
	</view>
</template>

<script>
	import NavBar from '@/components/NavBar.vue';
	import Footer from '@/components/Footer.vue';
	import Breadcrumbs from '@/components/Breadcrumbs.vue';

	export default {
		components: {
			NavBar,
			Footer,
			Breadcrumbs
		},
		data() {
			return {
				contact: {}
			};
		},
		onLoad() {
			this.fetchContact();
		},
		methods: {
			async fetchContact() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.contact = await guanwan.getContact();
				} catch (e) {
					console.error('获取联系我们失败', e);
				}
			},
			submitForm() {
				uni.showToast({
					title: '消息已发送',
					icon: 'success'
				});
			}
		}
	};
</script>

<style lang="scss" scoped>
	.content-section {
		padding: 100px 0;
		background-color: #fafafa;
		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
		}
	}

	.section-header {
		text-align: center;
		margin-bottom: 80px;
		.title {
			font-size: 40px;
			font-weight: 600;
			color: $gw-text-main;
			margin-bottom: 20px;
		}
		.subtitle {
			font-size: 16px;
			color: $gw-text-sub;
			letter-spacing: 1px;
		}
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1.5fr;
		gap: 60px;
		align-items: start;
	}

	.info-card {
		background-color: #fff;
		padding: 40px;
		border-radius: 20px;
		box-shadow: 0 10px 30px rgba(0,0,0,0.02);
		.info-item {
			display: flex;
			gap: 20px;
			margin-bottom: 40px;
			&:last-child { margin-bottom: 0; }
			.icon-box {
				width: 50px;
				height: 50px;
				background-color: #f0fdf4;
				border-radius: 12px;
				display: flex;
				align-items: center;
				justify-content: center;
				.iconfont {
					font-size: 24px;
					color: $gw-primary;
				}
			}
			.info-content {
				.info-label {
					font-size: 14px;
					color: $gw-text-sub;
					margin-bottom: 8px;
					font-weight: 500;
				}
				.info-value {
					font-size: 18px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 5px;
				}
				.info-sub {
					font-size: 14px;
					color: $gw-text-sub;
				}
			}
		}
	}

	.qrcode-section {
		margin-top: 40px;
		display: flex;
		justify-content: center;
		.qrcode-box {
			text-align: center;
			.qrcode-img {
				width: 150px;
				height: 150px;
				border-radius: 12px;
				margin-bottom: 15px;
				border: 1px solid #eee;
				padding: 10px;
				background-color: #fff;
			}
			text {
				font-size: 14px;
				color: $gw-text-sub;
				font-weight: 500;
			}
		}
	}

	.form-card {
		background-color: #fff;
		padding: 50px;
		border-radius: 24px;
		box-shadow: 0 20px 50px rgba(0,0,0,0.03);
		.form-row {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 20px;
		}
		.form-group {
			margin-bottom: 20px;
			.form-input, .form-textarea {
				width: 100%;
				background-color: #f8f9fa;
				border: 1px solid #f0f0f0;
				border-radius: 12px;
				padding: 15px 20px;
				font-size: 15px;
				color: $gw-text-main;
				transition: all 0.3s;
				&:focus {
					background-color: #fff;
					border-color: $gw-primary;
					box-shadow: 0 0 0 4px rgba(24, 160, 88, 0.1);
				}
			}
			.form-textarea {
				height: 150px;
				resize: none;
			}
		}
		.form-btn {
			background-color: $gw-primary;
			color: #fff;
			text-align: center;
			padding: 16px;
			border-radius: 12px;
			font-size: 16px;
			font-weight: 600;
			cursor: pointer;
			transition: all 0.3s;
			margin-top: 10px;
			&:hover {
				transform: translateY(-2px);
				box-shadow: 0 10px 20px rgba(24, 160, 88, 0.2);
				background-color: darken($gw-primary, 5%);
			}
		}
	}

	@media screen and (max-width: 992px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
	}

	@media screen and (max-width: 768px) {
		.content-section { padding: 60px 0; }
		.section-header { margin-bottom: 40px; }
		.form-card { padding: 30px; }
		.form-row { grid-template-columns: 1fr; }
	}
</style>
