
import BucketListRepository from "./bucketList.repository.js";


export default class BucketListController {

    constructor(){
      this.bucketListRespository  = new BucketListRepository();
    }


  add = async (req, res) => {
    const { title, description, dateAdded, targetDate, isCompleted } = req.body;
    // Refactor to use the repository method
    const item = await this.bucketListRespository.addBucketListItem(title, description, dateAdded, targetDate, isCompleted );

    res.status(201).send(item);
  };

  get = async (req, res) => {
    const { title } = req.query;
    // Refactor to use the repository method
    const item = await this.bucketListRespository.findOneBucketListItem(title);


    if (!item) {
      res.status(200).send("Item not found.");
    } else {
      res.status(200).send(item);
    }
  };
}
