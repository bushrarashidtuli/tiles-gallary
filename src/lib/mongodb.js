
import { setServers, promises as dns } from "node:dns";
import { MongoClient } from "mongodb";

setServers(["1.1.1.1", "1.0.0.1"]);

// Temporary MongoDB DNS diagnostic test
dns.resolveSrv(
  "_mongodb._tcp.cluster0.p6plxia.mongodb.net"
)
  .then((records) => {
    console.log("[MongoDB DNS test] SUCCESS:", records);
  })
  .catch((error) => {
    console.error("[MongoDB DNS test] FAILED:", error);
  });

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

const globalWithMongo = global;

let client;

if (process.env.NODE_ENV === "development") {
  if (!globalWithMongo._mongoClient) {
    globalWithMongo._mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }

  client = globalWithMongo._mongoClient;
} else {
  client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });
}

export { client };
