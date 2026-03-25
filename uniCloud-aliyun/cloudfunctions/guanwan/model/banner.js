const db = uniCloud.database();

class BannerModel {
  async getList() {
    return await db.collection('guanwan-banner')
      .where({ status: true })
      .orderBy('sort', 'asc')
      .get();
  }
}

module.exports = new BannerModel();
