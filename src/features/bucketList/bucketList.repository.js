import { getDB } from "../../config/mongodb.js";

class BucketListRepository {
  async addBucketListItem(title, description, dateAdded, targetDate, isCompleted) {
    const db = getDB();
    const newItem = { title, description, dateAdded, targetDate, isCompleted };
    await db.collection("bucketListItems").insertOne(newItem);
    return newItem; // ✅ no _id, just return the same item
  }

  async findOneBucketListItem(title) {
    const db = getDB();
    const item = await db.collection("bucketListItems").findOne({ title });
    return item;
  }
}

export default BucketListRepository;
