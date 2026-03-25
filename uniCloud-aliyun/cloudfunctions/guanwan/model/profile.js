const db = uniCloud.database();

class ProfileModel {
  async getDetail() {
    return await db.collection('guanwan-profile')
      .limit(1)
      .get();
  }
}

module.exports = new ProfileModel();
