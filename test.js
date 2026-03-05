// function to add two numbers
function addNumbers(a, b) {
  return a + b;
}

// function to get site content
function getSiteContent(url) {
  return new Promise((resolve, reject) => {
    const https = require('https');
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// test the addNumbers function
console.log(addNumbers(5, 10)); // should print 15

// test the getSiteContent function
getSiteContent('https://www.example.com')
  .then(content => console.log(content))
  .catch(err => console.error(err));    