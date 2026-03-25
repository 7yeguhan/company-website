<template>
	<view class="products-list-page">
		<NavBar />
		<Breadcrumbs title="产品中心" subtitle="为您的数字化转型提供创新解决方案。" />
		
		<view class="content-section">
			<view class="container">
				<view class="product-grid">
					<view class="product-card" v-for="(item, index) in productsList" :key="index" @click="goToDetail(item._id)">
						<view class="product-image">
							<image :src="item.image_url" mode="aspectFill"></image>
							<view class="hover-overlay">
								<view class="view-btn">查看详情</view>
							</view>
						</view>
						<view class="product-info">
							<view class="product-category">{{ item.category }}</view>
							<view class="product-name">{{ item.name }}</view>
							<view class="product-summary">{{ item.summary }}</view>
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
				productsList: []
			};
		},
		onLoad() {
			this.fetchProductsList();
		},
		methods: {
			async fetchProductsList() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.productsList = await guanwan.getProductsList({});
				} catch (e) {
					console.error('获取产品列表失败', e);
				}
			},
			goToDetail(id) {
				uni.navigateTo({ url: `/pages/products/detail?id=${id}` });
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

	.section-header {
		text-align: center;
		margin-bottom: 60px;
		.title {
			font-size: 40px;
			font-weight: 300;
			color: $gw-dark;
			margin-bottom: 10px;
		}
		.subtitle {
			font-size: 14px;
			color: $gw-text-sub;
			letter-spacing: 1px;
		}
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
		.product-card {
			background-color: #fff;
			border-radius: 20px;
			overflow: hidden;
			box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04);
			transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
			cursor: pointer;
			border: 1px solid #f5f5f5;
			&:hover {
				transform: translateY(-15px);
				box-shadow: 0 30px 70px rgba(0, 0, 0, 0.12);
				.product-image image { transform: scale(1.1); }
				.hover-overlay { opacity: 1; }
			}
			.product-image {
				width: 100%;
				height: 280px;
				overflow: hidden;
				position: relative;
				image {
					width: 100%;
					height: 100%;
					transition: transform 0.6s;
				}
				.hover-overlay {
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					height: 100%;
					background-color: rgba(24, 160, 88, 0.1);
					display: flex;
					align-items: center;
					justify-content: center;
					opacity: 0;
					transition: all 0.4s;
					backdrop-filter: blur(2px);
					.view-btn {
						background-color: #fff;
						color: $gw-primary;
						padding: 12px 30px;
						border-radius: 30px;
						font-size: 14px;
						font-weight: 600;
						box-shadow: 0 10px 20px rgba(0,0,0,0.1);
						transform: translateY(20px);
						transition: 0.4s;
					}
				}
			}
			&:hover .hover-overlay .view-btn { transform: translateY(0); }
			.product-info {
				padding: 35px;
				.product-category {
					font-size: 12px;
					color: $gw-primary;
					background-color: #f0fdf4;
					padding: 5px 15px;
					border-radius: 6px;
					display: inline-block;
					margin-bottom: 20px;
					font-weight: 500;
				}
				.product-name {
					font-size: 22px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 15px;
					transition: color 0.3s;
				}
				.product-summary {
					font-size: 15px;
					color: $gw-text-sub;
					line-height: 1.7;
					margin-bottom: 25px;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
			}
		}
	}

	@media screen and (max-width: 992px) {
		.product-grid { grid-template-columns: repeat(2, 1fr); }
	}

	@media screen and (max-width: 768px) {
		.product-grid { grid-template-columns: 1fr; }
		.section-header .title { font-size: 32px; }
	}
</style>
