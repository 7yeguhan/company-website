<template>
	<view class="news-detail-page">
		<NavBar />
		<Breadcrumbs title="新闻详情" simple />
		
		<view class="content-section">
			<view class="container">
				<view class="news-header">
					<view class="title">{{ news.title }}</view>
					<view class="meta">
						<text class="author" v-if="news.author">作者：{{ news.author }}</text>
						<text class="date">发布时间：{{ formatDate(news.publish_date) }}</text>
					</view>
				</view>
				<view class="news-body">
					<image v-if="news.image_url" :src="news.image_url" mode="widthFix" class="main-image"></image>
					<view class="text-content" v-html="news.content"></view>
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
				news: {}
			};
		},
		onLoad(options) {
			if (options.id) {
				this.fetchNewsDetail(options.id);
			}
		},
		methods: {
			async fetchNewsDetail(id) {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.news = await guanwan.getNewsDetail(id);
				} catch (e) {
					console.error('获取新闻详情失败', e);
				}
			},
			formatDate(timestamp) {
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = (date.getMonth() + 1).toString().padStart(2, '0');
				const day = date.getDate().toString().padStart(2, '0');
				return `${year}-${month}-${day}`;
			}
		}
	};
</script>

<style lang="scss" scoped>
	.content-section {
		padding: 60px 0;
		.container {
			width: 100%;
			max-width: 900px;
			margin: 0 auto;
			padding: 0 20px;
		}
	}

	.news-header {
		text-align: center;
		margin-bottom: 40px;
		border-bottom: 1px solid #eee;
		padding-bottom: 30px;
		.title {
			font-size: 32px;
			font-weight: bold;
			color: #333;
			margin-bottom: 20px;
		}
		.meta {
			font-size: 14px;
			color: #999;
			display: flex;
			justify-content: center;
			gap: 20px;
		}
	}

	.news-body {
		.main-image {
			width: 100%;
			border-radius: 8px;
			margin-bottom: 30px;
		}
		.text-content {
			font-size: 16px;
			line-height: 2;
			color: #444;
			white-space: pre-wrap;
		}
	}
</style>
