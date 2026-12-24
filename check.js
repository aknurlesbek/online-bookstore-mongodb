const fs = require("fs")
const assert = require("assert")
const folder = "data/samples/"

function read(file) {
  const text = fs.readFileSync(folder + file, "utf8")
  JSON.parse(text)
  const doc = EJSON.parse(text, { relaxed: false })
  assert(doc._id instanceof ObjectId, file)
  return doc
}

const author = read("authors.json")
const book = read("books.json")
const customer = read("customers.json")
const order = read("orders.json")
const reviews = fs.readdirSync(folder).filter(name => name.startsWith("reviews") && name.endsWith(".json")).map(read)

for (const text of [author.name, book.title, book.genre, customer.name, customer.email]) {
  assert(typeof text === "string" && text.length > 0)
}
assert(book.price instanceof Decimal128)
assert(book.stock instanceof Int32 && book.stock >= 0)
assert(Array.isArray(book.authors) && book.authors.length >= 1 && book.authors.length <= 5)
for (const credit of book.authors) {
  assert(credit.authorId instanceof ObjectId && credit.authorId.equals(author._id))
  assert(credit.name === author.name)
}

assert(order.customerId instanceof ObjectId && order.customerId.equals(customer._id))
assert(order.placedAt instanceof Date && !isNaN(order.placedAt.getTime()))
assert(Array.isArray(order.items) && order.items.length >= 1 && order.items.length <= 20)
for (const item of order.items) {
  assert(item.bookId instanceof ObjectId && item.bookId.equals(book._id))
  assert(typeof item.title === "string" && item.unitPrice instanceof Decimal128)
  assert(item.qty instanceof Int32 && item.qty >= 1 && item.qty <= 10)
}

const pairs = new Set()
let sum = 0
assert(reviews.length > 0)
for (const review of reviews) {
  assert(review.bookId instanceof ObjectId && review.bookId.equals(book._id))
  assert(review.customerId instanceof ObjectId && review.customerId.equals(customer._id))
  assert(review.createdAt instanceof Date && !isNaN(review.createdAt.getTime()))
  assert(typeof review.text === "string")
  assert(review.stars instanceof Int32 && review.stars >= 1 && review.stars <= 5)
  const key = review.bookId.toString() + ":" + review.customerId.toString()
  assert(!pairs.has(key), "Only one review per customer and book")
  pairs.add(key)
  sum += Number(review.stars)
}
assert(book.rating.count instanceof Int32 && Number(book.rating.count) === reviews.length)
assert(book.rating.sum instanceof Int32 && Number(book.rating.sum) === sum)
print("Sample checks passed.")
