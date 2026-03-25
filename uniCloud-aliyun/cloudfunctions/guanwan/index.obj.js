const BannerModel = require('./model/banner');
const ProfileModel = require('./model/profile');
const NewsModel = require('./model/news');
const ProductsModel = require('./model/products');
const JobsModel = require('./model/jobs');
const ContactModel = require('./model/contact');

module.exports = {
  _before: function () {
    // 权限校验或预处理
  },

  /**
   * 获取首页所有数据
   */
  async getHomeData() {
    const banners = await BannerModel.getList();
    const recommendedNews = await NewsModel.getList({ is_recommend: true, pageSize: 4 });
    const recommendedProducts = await ProductsModel.getList({ is_recommend: true, pageSize: 6 });
    const profile = await ProfileModel.getDetail();

    return {
      banners: banners.data,
      news: recommendedNews.data,
      products: recommendedProducts.data,
      profile: profile.data[0] || {}
    };
  },

  /**
   * 获取公司简介
   */
  async getProfile() {
    const res = await ProfileModel.getDetail();
    return res.data[0] || {};
  },

  /**
   * 获取新闻列表
   */
  async getNewsList(params) {
    const res = await NewsModel.getList(params);
    return res.data;
  },

  /**
   * 获取新闻详情
   */
  async getNewsDetail(id) {
    const res = await NewsModel.getDetail(id);
    return res.data[0] || null;
  },

  /**
   * 获取产品列表
   */
  async getProductsList(params) {
    const res = await ProductsModel.getList(params);
    return res.data;
  },

  /**
   * 获取产品详情
   */
  async getProductsDetail(id) {
    const res = await ProductsModel.getDetail(id);
    return res.data[0] || null;
  },

  /**
   * 获取招聘列表
   */
  async getJobsList(params) {
    const res = await JobsModel.getList(params);
    return res.data;
  },

  /**
   * 获取招聘详情
   */
  async getJobsDetail(id) {
    const res = await JobsModel.getDetail(id);
    return res.data[0] || null;
  },

  /**
   * 获取联系我们
   */
  async getContact() {
    const res = await ContactModel.getDetail();
    return res.data[0] || {};
  }
};
