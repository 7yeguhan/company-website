<template>
	<view class="product-detail-page">
		<NavBar />
		<Breadcrumbs title="产品详情" simple />
		
		<view class="content-section">
			<view class="container">
				<view class="product-header">
					<view class="product-main">
						<view class="product-img-wrapper">
							<image :src="product.image_url" mode="aspectFill" class="product-img"></image>
						</view>
						<view class="product-info">
							<view class="product-category">{{ product.category }}</view>
							<view class="product-name">{{ product.name }}</view>
							<view class="product-summary">{{ product.summary }}</view>
							<view class="contact-btn" @click="goToContact">咨询合作</view>
						</view>
					</view>
				</view>
				<view class="product-body">
					<view class="section-title">产品详情</view>
					<view class="text-content" v-html="product.content"></view>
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
				product: {}
			};
		},
		onLoad(options) {
			if (options.id) {
				this.fetchProductDetail(options.id);
			}
		},
		methods: {
			async fetchProductDetail(id) {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.product = await guanwan.getProductsDetail(id);
				} catch (e) {
					console.error('获取产品详情失败', e);
				}
			},
			goToContact() {
				uni.navigateTo({ url: '/pages/contact/contact' });
			}
		}
	};
</script>

<style lang="scss" scoped>
	.content-section {
		padding: 80px 0;
		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
		}
	}

	.product-header {
		margin-bottom: 100px;
		.product-main {
			display: grid;
			grid-template-columns: 1.2fr 1fr;
			gap: 80px;
			align-items: center;
			.product-img-wrapper {
				height: 500px;
				border-radius: 16px;
				overflow: hidden;
				box-shadow: 0 20px 50px rgba(0,0,0,0.06);
				.product-img {
					width: 100%;
					height: 100%;
				}
			}
			.product-info {
				.product-category {
					font-size: 13px;
					color: $gw-primary;
					background-color: #f0fdf4;
					padding: 5px 15px;
					border-radius: 6px;
					display: inline-block;
					margin-bottom: 25px;
					font-weight: 500;
				}
				.product-name {
					font-size: 44px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 30px;
					line-height: 1.3;
				}
				.product-summary {
					font-size: 16px;
					line-height: 1.8;
					color: $gw-text-sub;
					margin-bottom: 50px;
				}
				.contact-btn {
					display: inline-block;
					padding: 16px 50px;
					background-color: $gw-primary;
					color: #fff;
					font-size: 15px;
					font-weight: 600;
					border-radius: 30px;
					cursor: pointer;
					transition: all 0.3s;
					&:hover {
						transform: translateY(-3px);
						box-shadow: 0 10px 20px rgba(24, 160, 88, 0.2);
					}
				}
			}
		}
	}

	.product-body {
		padding: 80px 0;
		background-color: #fafafa;
		.section-title {
			font-size: 32px;
			font-weight: 600;
			margin-bottom: 50px;
			text-align: center;
			color: $gw-text-main;
			position: relative;
			&::after {
				content: '';
				display: block;
				width: 50px;
				height: 3px;
				background-color: $gw-primary;
				margin: 20px auto 0;
				border-radius: 2px;
			}
		}
		.text-content {
			font-size: 17px;
			line-height: 2;
			color: $gw-text-sub;
			max-width: 900px;
			margin: 0 auto;
			letter-spacing: 0.5px;
			::v-deep p {
				margin-bottom: 25px;
			}
			::v-deep img {
				max-width: 100%;
				border-radius: 12px;
				margin: 30px 0;
				box-shadow: 0 10px 30px rgba(0,0,0,0.05);
			}
		}
	}

	@media screen and (max-width: 992px) {
		.product-header .product-main {
			grid-template-columns: 1fr;
			gap: 40px;
			.product-img-wrapper {
				width: 100%;
				height: 400px;
			}
			.product-info .product-name { font-size: 36px; }
		}
	}
</style>
