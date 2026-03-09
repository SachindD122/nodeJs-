// function fruit(item){
//  console.log("fruit name is: "+item)
// }
// fruit("Apple")
// let fs1 = require("fs")
// fs1.writeFileSync("hllo.txt", "Hello how can help you!")

// fs1.unlinkSync("hllo.txt")
// fs1.writeFile("sachi.txsst", "Hi sachi", (err) => { if (err) throw err; });

const http = require('http')
http.createServer((req,resp)=>{
 resp.write("<h1>Hello sachin </h1>")
 resp.end("Hello word")
}).listen(5000)

