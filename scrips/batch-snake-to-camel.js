/**
 * a tool script for batch convert snake to camel
 * 
 * since there are so many files contain the snakeCase variables， modify them by hand is not a good idea
 * also some situation we should remain snakeCase
 * therefore we use this script to batch convert snake to camel only for a single file 
 * and you should check the convert result to avoid some misuse
 * 
 * you can run this script by command like below:
 * --------------------------------------------------------------------------
 * node batch-snake-to-camel.js -f src/modules/users/components/activity.tsx
 * --------------------------------------------------------------------------
 */ 

/* eslint-disable */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(3);
const filePath = args[0];

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const regex = /(_\w)/g;
  const newContent = content.replace(regex, (match) => match[1].toUpperCase());
  return newContent;
}
const fullFilePath = path.join(__dirname, '../', filePath);
const newContent = processFile(fullFilePath);
fs.writeFileSync(fullFilePath, newContent);