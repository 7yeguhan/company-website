const db = uniCloud.database();

class ProductsModel {
  async getList(params = {}) {
    const { is_recommend, category, page = 1, pageSize = 10 } = params;
    const query = { status: true };
    if (is_recommend !== undefined) query.is_recommend = is_recommend;
    if (category) query.category = category;
    
    return await db.collection('guanwan-products')
      .where(query)
      .orderBy('sort', 'asc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
  }

  async getDetail(id) {
    return await db.collection('guanwan-products').doc(id).get();
  }
}

module.exports = new ProductsModel();
