const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {

if(req.method === 'GET' && req.url === '/') {
fs.readFile('index.html', (err, data) => {
res.writeHead(200, {'Content-Type':'text/html'});
res.write(data);
res.end();
});
}

else if(req.method === 'POST' && req.url === '/submit') {

let body = "";

req.on('data', chunk => {
body += chunk.toString();
});

req.on('end', () => {

const formData = querystring.parse(body);

if(!formData.name || !formData.email || !formData.age || !formData.password){
res.end("Server Validation Failed");
return;
}

fs.writeFileSync('data.json', JSON.stringify(formData));

res.end("Form Submitted Successfully");

});

}

});

server.listen(5000, () => {
console.log("Server running at http://localhost:5000");
});