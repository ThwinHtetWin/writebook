const crypto = require('crypto');

const hash = crypto.createHash('md5').update('p@ssw0rd').digest('hex');
console.log(hash);
console.log('thwinhtet12987654');
