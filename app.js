const http = require('http');

function getMessage() {
    return 'Jenkins Multibranch Pipeline Working!';
}

if (require.main === module) {
    http.createServer((req, res) => {
        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });
        res.end(getMessage());
    }).listen(3000, '0.0.0.0');
}

module.exports = { getMessage };