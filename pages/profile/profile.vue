<template>
	<view class="profile-page">
		<NavBar />
		<Breadcrumbs title="公司简介" subtitle="Corporate Profile" />
		
		<view class="content-section">
			<view class="container">
				<view class="profile-body">
					<view class="image-wrapper">
						<image v-if="profile.image_url" :src="profile.image_url" mode="aspectFill" class="main-image"></image>
					</view>
					<view class="text-content" v-html="profile.content"></view>
					<video v-if="profile.video_url" :src="profile.video_url" controls class="main-video"></video>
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
				profile: {}
			};
		},
		onLoad() {
			this.fetchProfile();
		},
		methods: {
			async fetchProfile() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.profile = await guanwan.getProfile();
				} catch (e) {
					console.error('获取公司简介失败', e);
				}
			}
		}
	};
</script>

<style lang="scss" scoped>
	.profile-page {
		background-color: $gw-white;
	}

	.content-section {
		padding: 80px 0;
		.container {
			width: 100%;
			max-width: 900px;
			margin: 0 auto;
			padding: 0 20px;
		}
	}

	.section-header {
		text-align: center;
		margin-bottom: 80px;
		.section-title {
			font-size: 40px;
			font-weight: 600;
			color: $gw-text-main;
			margin-bottom: 20px;
		}
		.section-subtitle {
			font-size: 16px;
			color: $gw-text-sub;
			letter-spacing: 1px;
			text-transform: none;
			font-weight: normal;
		}
	}

	.profile-body {
		.image-wrapper {
			width: 100%;
			height: 500px;
			overflow: hidden;
			margin-bottom: 60px;
			border-radius: 20px;
			box-shadow: 0 20px 60px rgba(0,0,0,0.06);
			border: 1px solid #f0f0f0;
			.main-image {
				width: 100%;
				height: 100%;
				transition: transform 0.6s;
			}
			&:hover .main-image { transform: scale(1.02); }
		}

		.text-content {
			font-size: 17px;
			line-height: 2;
			color: $gw-text-sub;
			text-align: justify;
			margin-bottom: 60px;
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

		.main-video {
			width: 100%;
			height: 500px;
			border-radius: 20px;
			box-shadow: 0 20px 60px rgba(0,0,0,0.06);
			margin-bottom: 60px;
			background-color: #000;
		}
	}

	@media screen and (max-width: 768px) {
		.profile-body .main-video {
			height: 250px;
		}
		.profile-body .image-wrapper {
			height: 250px;
		}
		.section-header .section-title { font-size: 28px; }
	}
</style>
