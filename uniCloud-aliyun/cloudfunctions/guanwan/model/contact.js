const db = uniCloud.database();

class ContactModel {
  async getDetail() {
    return await db.collection('guanwan-contact')
      .limit(1)
      .get();
  }
}

module.exports = new ContactModel();
