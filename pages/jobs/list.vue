<template>
	<view class="jobs-list-page">
		<NavBar />
		<Breadcrumbs title="招贤纳士" subtitle="与优秀的团队一起，创造不凡的未来。" />
		
		<view class="content-section">
			<view class="container">
				<view class="jobs-list">
					<view class="job-item" v-for="(item, index) in jobsList" :key="index" @click="toggleJob(index)">
						<view class="job-header" :class="{ active: activeIndex === index }">
							<view class="job-info">
								<view class="job-title">{{ item.title }}</view>
								<view class="job-meta">
									<view class="meta-tag">{{ item.department }}</view>
									<view class="meta-tag">{{ item.location }}</view>
									<view class="meta-tag salary">{{ item.salary }}</view>
								</view>
							</view>
							<view class="job-arrow iconfont icon-arrow-down"></view>
						</view>
						<view class="job-detail" v-if="activeIndex === index">
							<view class="detail-section">
								<view class="detail-title">岗位职责</view>
								<view class="detail-content">{{ item.description }}</view>
							</view>
							<view class="detail-section">
								<view class="detail-title">任职要求</view>
								<view class="detail-content">{{ item.requirements }}</view>
							</view>
							<view class="apply-btn-wrapper">
								<view class="apply-btn" @click.stop="applyJob(item.title)">立即申请</view>
							</view>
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
				jobsList: [],
				activeIndex: -1
			};
		},
		onLoad() {
			this.fetchJobsList();
		},
		methods: {
			async fetchJobsList() {
				try {
					const guanwan = uniCloud.importObject('guanwan');
					this.jobsList = await guanwan.getJobsList({});
				} catch (e) {
					console.error('获取招聘列表失败', e);
				}
			},
			toggleJob(index) {
				this.activeIndex = this.activeIndex === index ? -1 : index;
			},
			applyJob(title) {
				uni.showModal({
					title: 'Apply Position',
					content: `You are applying for: ${title}\nPlease send your resume to: hr@guanwan.com`,
					showCancel: false,
					confirmColor: '#004e92'
				});
			}
		}
	};
</script>

<style lang="scss" scoped>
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

	.jobs-list {
		display: flex;
		flex-direction: column;
		gap: 20px;
		.job-item {
			background-color: #fff;
			border-radius: 16px;
			overflow: hidden;
			box-shadow: 0 10px 30px rgba(0, 0, 0, 0.02);
			border: 1px solid #f5f5f5;
			transition: all 0.3s;
			&:hover {
				border-color: rgba(24, 160, 88, 0.2);
				box-shadow: 0 15px 40px rgba(0, 0, 0, 0.06);
			}
			.job-header {
				padding: 30px;
				display: flex;
				justify-content: space-between;
				align-items: center;
				cursor: pointer;
				transition: all 0.3s;
				&.active {
					background-color: #fafafa;
					.job-arrow { transform: rotate(180deg); color: $gw-primary; }
				}
				.job-info {
					.job-title {
						font-size: 22px;
						font-weight: 600;
						color: $gw-text-main;
						margin-bottom: 12px;
					}
					.job-meta {
						display: flex;
						flex-wrap: wrap;
						gap: 15px;
						.meta-tag {
							font-size: 13px;
							color: $gw-text-sub;
							background-color: #f8f9fa;
							padding: 4px 12px;
							border-radius: 6px;
							&.salary {
								color: $gw-primary;
								background-color: #f0fdf4;
								font-weight: 600;
							}
						}
					}
				}
				.job-arrow {
					font-size: 20px;
					color: #ccc;
					transition: all 0.3s;
				}
			}
			.job-detail {
				padding: 0 30px 30px;
				background-color: #fafafa;
				border-top: 1px solid #f0f0f0;
				.detail-section {
					margin-top: 25px;
					.detail-title {
						font-size: 16px;
						font-weight: 600;
						color: $gw-text-main;
						margin-bottom: 12px;
						display: flex;
						align-items: center;
						gap: 10px;
						&:before {
							content: "";
							width: 4px;
							height: 16px;
							background-color: $gw-primary;
							border-radius: 2px;
						}
					}
					.detail-content {
						font-size: 15px;
						color: $gw-text-sub;
						line-height: 1.8;
						white-space: pre-line;
					}
				}
				.apply-btn-wrapper {
					margin-top: 40px;
					display: flex;
					justify-content: flex-start;
					.apply-btn {
						background-color: $gw-primary;
						color: #fff;
						padding: 14px 40px;
						border-radius: 30px;
						font-size: 15px;
						font-weight: 600;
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
	}
</style>
