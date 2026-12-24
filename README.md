# Online Bookstore

Astana IT University · Big Data Analytics · Advanced Databases (NoSQL)  
BDA-2509 · Moldir Kaidar and Lesbek Aknur

Assignment 3 describes how a bookstore manages books, purchases and reviews in MongoDB. The database and secondary indexes will be implemented later.

## Collections

- **books** stores current prices in KZT, stock, up to five authors and rating totals.
- **authors** stores each author’s name.
- **customers** stores customer names and email addresses.
- **orders** keeps the price paid for each of up to 20 different titles.
- **reviews** allows one editable review per customer per book. Readers do not need to buy the book here.

## Files

- [docs/a3](docs/a3) contains the [report](docs/a3/Assignment%203.pdf), [ERD](docs/a3/ERD.png), [CRD](docs/a3/CRD.png) and editable SVG files.
- [data/samples](data/samples) contains one Extended JSON example per collection.
- [queries/a3_queries.js](queries/a3_queries.js) contains the three example queries. Query 02 changes stock and covers only one part of checkout.

## Check the samples

Run `mongosh --nodb --norc --file check.js` from the project folder. It checks the sample files without connecting to a database.

## Sources

AITU Assignment 3 (2026–27) · [MongoDB lecture](https://youtu.be/3GHZd0zv170) · [Schema Design Process](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/)
