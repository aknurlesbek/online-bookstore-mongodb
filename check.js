const fs=require("fs")
const read=p=>fs.readFileSync(p,"utf8")
const check=(x,msg)=>{if(!x)throw Error(msg)}
const keys=(v,k)=>check(Object.keys(v).sort().join()==k.split(" ").sort().join(),k)
const get=(name,k)=>{
 const s=read("data/samples/"+name+".json")
 JSON.parse(s)
 const v=EJSON.parse(s,{relaxed:false})
 keys(v,"_id "+k)
 check(v._id instanceof ObjectId,name)
 return v
}
const a=get("authors","name"), b=get("books","authors title genre price stock rating"),c=get("customers","email name"),o=get("orders","customerId placedAt items"),r=get("reviews","customerId bookId stars text createdAt")
const i=o.items[0],t=b.authors[0]
keys(i,"bookId title qty unitPrice")
keys(t,"authorId name")
keys(b.rating,"sum count")
check(new Set([a,b,c,o,r].map(v=>v._id.toString())).size===5,"ids")
check(t.authorId.equals(a._id)&&t.name===a.name&&b.authors.length===1,"credits")
check(o.customerId.equals(c._id)&&r.customerId.equals(c._id)&&r.bookId.equals(b._id)&&i.bookId.equals(b._id),"links")
check(o.items.length===1&&i.title===b.title&&[b.price,i.unitPrice].every(x=>x._bsontype==="Decimal128"&&x.toString()==="6490.00"),"line")
check([b.stock,r.stars,i.qty,b.rating.count,b.rating.sum].every(x=>x._bsontype==="Int32")&&+i.qty===1&&+b.stock===12&&+r.stars===5&&+b.rating.sum===5&&+b.rating.count===1,"numbers")
check(o.placedAt instanceof Date&&r.createdAt instanceof Date&&o.placedAt<r.createdAt,"dates")
const js=read("queries/a3_queries.js")
new Function("db",js)
check(js.split(b._id.toString()).length===3&&js.includes('"'+b.genre+'"')&&js.includes("stock: -1"),"queries")
print("PASS: five EJSON fixtures, BSON types, references, rating, query syntax and sample filters. No database operations.")
