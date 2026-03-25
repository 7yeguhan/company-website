<template>
	<view class="news-list-page">
		<NavBar />
		<Breadcrumbs title="新闻中心" subtitle="关注我们的最新动态与行业新闻。" />
		
		<view class="content-section">
			<view class="container">
				<!-- 分类筛选 -->
				<view class="category-filter">
					<view 
						v-for="category in categories" 
						:key="category.value"
						class="category-item"
						:class="{ active: selectedCategory === category.value }"
						@click="selectCategory(category.value)"
					>
						{{ category.label }}
					</view>
				</view>
				
				<!-- 新闻列表 -->
				<view class="news-grid" v-if="newsList.length > 0">
					<view class="news-card" v-for="(item, index) in newsList" :key="index" @click="goToDetail(item._id)">
						<view class="news-image">
							<image :src="item.image_url" mode="aspectFill"></image>
							<view class="news-date-tag">
								<text class="day">{{ formatDate(item.publish_date, 'DD') }}</text>
								<text class="month">{{ formatDate(item.publish_date, 'MM') }}</text>
							</view>
						</view>
						<view class="news-info">
							<view class="news-category" v-if="item.category">{{ item.category }}</view>
							<view class="news-title">{{ item.title }}</view>
							<view class="news-summary">{{ item.summary }}</view>
							<view class="news-more">阅读更多 <text class="iconfont icon-arrow-right"></text></view>
						</view>
					</view>
				</view>
				
				<!-- 空状态 -->
				<view class="empty-state" v-else>
					<view class="empty-icon">📰</view>
					<view class="empty-text">暂无新闻数据</view>
				</view>
				
				<!-- 分页 -->
				<view class="pagination" v-if="total > 0">
					<view class="pagination-item" @click="prevPage" :class="{ disabled: currentPage === 1 }">上一页</view>
					<view class="pagination-info">
						第 {{ currentPage }} / {{ totalPages }} 页，共 {{ total }} 条
					</view>
					<view class="pagination-item" @click="nextPage" :class="{ disabled: currentPage === totalPages }">下一页</view>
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
				newsList: [],
				categories: [
					{ label: '全部', value: '' },
					{ label: '公司动态', value: 'company' },
					{ label: '行业新闻', value: 'industry' },
					{ label: '技术资讯', value: 'tech' }
				],
				selectedCategory: '',
				currentPage: 1,
				pageSize: 10,
				total: 0
			};
		},
		onLoad() {
			this.fetchNewsList();
		},
		computed: {
			totalPages() {
				return Math.ceil(this.total / this.pageSize);
			}
		},
		methods: {
			async fetchNewsList() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					const res = await guanwan.getNewsList({
						category: this.selectedCategory,
						page: this.currentPage,
						pageSize: this.pageSize
					});
					this.newsList = res.list || [];
					this.total = res.total || 0;
				} catch (e) {
					console.error('获取新闻列表失败', e);
				}
			},
			selectCategory(category) {
				this.selectedCategory = category;
				this.currentPage = 1;
				this.fetchNewsList();
			},
			prevPage() {
				if (this.currentPage > 1) {
					this.currentPage--;
					this.fetchNewsList();
				}
			},
			nextPage() {
				if (this.currentPage < this.totalPages) {
					this.currentPage++;
					this.fetchNewsList();
				}
			},
			goToDetail(id) {
				uni.navigateTo({ url: `/pages/news/detail?id=${id}` });
			},
			formatDate(timestamp, type) {
				if (!timestamp) return '';
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = (date.getMonth() + 1).toString().padStart(2, '0');
				const day = date.getDate().toString().padStart(2, '0');
				if (type === 'DD') return day;
				if (type === 'MM') return `${year}.${month}`;
				return `${year}-${month}-${day}`;
			}
		}
	};
</script>

<style lang="scss" scoped>
	.news-list-page {
		min-height: 100vh;
		background-color: #fff;
	}

	.content-section {
		padding: 80px 0;
		.container {
			width: 100%;
			max-width: $gw-container-width;
			margin: 0 auto;
			padding: 0 20px;
			box-sizing: border-box;
		}
	}

	.section-header {
		text-align: center;
		margin-bottom: 60px;
		.title {
			font-size: 36px;
			font-weight: 600;
			color: $gw-dark;
			margin-bottom: 15px;
			position: relative;
			display: inline-block;
			padding-bottom: 15px;
			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 50%;
				transform: translateX(-50%);
				width: 50px;
				height: 3px;
				background-color: $gw-primary;
			}
		}
		.subtitle {
			font-size: 16px;
			color: $gw-text-sub;
			margin-top: 10px;
		}
	}

	/* 分类筛选 */
	.category-filter {
		display: flex;
		gap: 15px;
		margin-bottom: 40px;
		flex-wrap: wrap;
		.category-item {
			padding: 8px 20px;
			border-radius: 20px;
			background-color: #f8f9fa;
			color: $gw-text-sub;
			font-size: 14px;
			cursor: pointer;
			transition: all 0.3s;
			&:hover {
				background-color: #e9ecef;
			}
			&.active {
				background-color: $gw-primary;
				color: #fff;
			}
		}
	}

	/* 新闻列表 */
	.news-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
		.news-card {
			background-color: #fff;
			transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
			cursor: pointer;
			border-radius: 16px;
			overflow: hidden;
			box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
			border: 1px solid #f5f5f5;
			&:hover {
				transform: translateY(-10px);
				box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
				.news-image image { transform: scale(1.1); }
			}
			.news-image {
				width: 100%;
				height: 240px;
				overflow: hidden;
				position: relative;
				image {
					width: 100%;
					height: 100%;
					transition: transform 0.6s;
				}
				.news-date-tag {
					position: absolute;
					top: 20px;
					left: 20px;
					background-color: rgba(255, 255, 255, 0.9);
					backdrop-filter: blur(5px);
					color: $gw-primary;
					padding: 10px 15px;
					display: flex;
					flex-direction: column;
					align-items: center;
					border-radius: 10px;
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					.day { font-size: 22px; font-weight: bold; }
					.month { font-size: 11px; font-weight: 500; opacity: 0.8; }
				}
			}
			.news-info {
				padding: 30px;
				.news-category {
					display: inline-block;
					padding: 4px 12px;
					background-color: #f0fdf4;
					color: $gw-primary;
					font-size: 12px;
					border-radius: 6px;
					margin-bottom: 12px;
				}
				.news-title {
					font-size: 20px;
					font-weight: 600;
					color: $gw-text-main;
					margin-bottom: 15px;
					transition: color 0.3s;
					line-height: 1.4;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
				.news-summary {
					font-size: 14px;
					color: $gw-text-sub;
					line-height: 1.7;
					margin-bottom: 25px;
					display: -webkit-box;
					-webkit-line-clamp: 3;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
				.news-more {
					font-size: 14px;
					color: $gw-text-main;
					font-weight: 600;
					display: flex;
					align-items: center;
					gap: 8px;
					transition: 0.3s;
					&:hover {
						color: $gw-primary;
						gap: 12px;
					}
				}
			}
		}
	}

	/* 空状态 */
	.empty-state {
		text-align: center;
		padding: 80px 0;
		.empty-icon {
			font-size: 64px;
			margin-bottom: 20px;
		}
		.empty-text {
			font-size: 16px;
			color: $gw-text-sub;
		}
	}

	/* 分页 */
	.pagination {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 30px;
		margin-top: 60px;
		.pagination-item {
			padding: 8px 20px;
			border-radius: 20px;
			background-color: #f8f9fa;
			color: $gw-text-main;
			font-size: 14px;
			cursor: pointer;
			transition: all 0.3s;
			&:hover:not(.disabled) {
				background-color: $gw-primary;
				color: #fff;
			}
			&.disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}
		.pagination-info {
			font-size: 14px;
			color: $gw-text-sub;
		}
	}

	@media screen and (max-width: 1200px) {
		.news-grid { gap: 20px; }
	}

	@media screen and (max-width: 992px) {
		.news-grid { grid-template-columns: repeat(2, 1fr); }
	}

	@media screen and (max-width: 768px) {
		.news-grid { grid-template-columns: 1fr; }
		.section-header {
			margin-bottom: 40px;
			.title { font-size: 28px; }
		}
		.content-section { padding: 40px 0; }
		.category-filter {
			gap: 10px;
			.category-item {
				padding: 6px 16px;
				font-size: 13px;
			}
		}
		.pagination {
			gap: 15px;
			.pagination-item {
				padding: 6px 16px;
				font-size: 13px;
			}
			.pagination-info {
				font-size: 12px;
			}
		}
	}
</style>
