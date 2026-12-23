// Design examples only. 02 changes stock. Do not run as a checkout script.
// 01
db.books.findOne(
  { _id: ObjectId("6791b4ac0eab7c29403df0a2") },
  { title: 1, authors: 1, price: 1, stock: 1, rating: 1 }
);

// 02
db.books.updateOne(
  { _id: ObjectId("6791b4ac0eab7c29403df0a2"), stock: { $gte: 1 } },
  { $inc: { stock: -1 } }
);

// 03
db.books.find(
  { genre: "Fiction" },
  { title: 1, authors: 1, price: 1 }
).sort({ price: 1, _id: 1 }).limit(20);
