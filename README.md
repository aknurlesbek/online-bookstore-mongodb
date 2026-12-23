# Online bookstore · MongoDB
Astana IT University, Advanced Databases (NoSQL), BDA-2509. Moldir Kaidar and Lesbek Aknur.

Assignment 3 design draft. Student review pending. No Atlas deployment, secondary indexes or server query tests. All sample identities are fictional.

Readers browse printed titles and place orders. Staff maintain stock and report sales. The books collection holds current prices, stock, bounded author credits and rating totals. Authors owns the master names. Customers stores profiles. Orders keeps up to 20 historical lines per receipt. Reviews links individual comments to books and customers. Use Decimal128 for KZT and UTC dates.

- docs/a3/ contains the report, PNG diagrams and editable SVG sources (open in Inkscape).
- data/samples/ contains one relaxed Extended JSON document per collection. File stems are collection names.
- queries/a3_queries.js contains the three highest priorities. Example 02 changes stock. Do not run the file against a live store.
- check.js validates this specific sample set offline. From this directory run `mongosh --nodb --norc --quiet --file check.js`. Update expected values when changing fixtures.

## Later implementation
Check the next assignment brief first. For an approved Atlas exercise use an isolated database, load authors and customers before books, then orders and reviews with a BSON-aware Extended JSON reader. Verify types, references and counters before testing. Test rollback on insufficient stock. Compare query plans when the indexing stage is assigned. Keep credentials outside Git.

## Sources
[Lecture](https://youtu.be/3GHZd0zv170) · [Slides](https://speakerdeck.com/ygenkina/data-modeling-with-mongodb) · [MongoDB schema design](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/) · AITU Assignment 3, 2026–27.
