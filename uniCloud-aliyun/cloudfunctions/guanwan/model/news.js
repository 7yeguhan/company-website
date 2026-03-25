const db = uniCloud.database();

class NewsModel {
  async getList(params = {}) {
    const { is_recommend, page = 1, pageSize = 10 } = params;
    const query = { status: true };
    if (is_recommend !== undefined) query.is_recommend = is_recommend;
    
    return await db.collection('guanwan-news')
      .where(query)
      .orderBy('sort', 'asc')
      .orderBy('publish_date', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
  }

  async getDetail(id) {
    return await db.collection('guanwan-news').doc(id).get();
  }
}

module.exports = new NewsModel();
