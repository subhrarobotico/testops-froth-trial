const path = require('path');
 
const files = [
    { folder: 'web', name: 'SauceDemo_buy_cheapest_item_vague_steps.js' }
];
 
// Resolve paths directly
const selectedFiles = files.map(file => path.resolve(process.cwd(), file.folder, file.name));
 
module.exports = {
    tests: [selectedFiles]
};