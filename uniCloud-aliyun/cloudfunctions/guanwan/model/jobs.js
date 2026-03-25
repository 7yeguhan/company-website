const db = uniCloud.database();

class JobsModel {
  async getList(params = {}) {
    const { page = 1, pageSize = 20 } = params;
    return await db.collection('guanwan-jobs')
      .where({ status: true })
      .orderBy('sort', 'asc')
      .orderBy('publish_date', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
  }

  async getDetail(id) {
    return await db.collection('guanwan-jobs').doc(id).get();
  }
}

module.exports = new JobsModel();
