const fs   = require('fs').promises;
const path = require('path');

function fileStore(relativePath) {
  const file = path.join(__dirname, '..', relativePath);

  async function read()  { return JSON.parse(await fs.readFile(file, 'utf-8')); }
  async function write(data) {
    await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf-8');
  }
  return { read, write };
}

module.exports = { fileStore };
