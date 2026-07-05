const mongoose = require("mongoose");

const uri =
  "mongodb://theaadityatiwari_db_user:Mohit12345@ac-hcimore-shard-00-00.xvgd7s5.mongodb.net:27017,ac-hcimore-shard-00-01.xvgd7s5.mongodb.net:27017,ac-hcimore-shard-00-02.xvgd7s5.mongodb.net:27017/?ssl=true&replicaSet=atlas-ol3q8v-shard-0&authSource=admin&appName=Cluster1&compressors=zlib";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected Successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Connection Error:");
    console.error(err);
    process.exit(1);
  });