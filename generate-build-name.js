const fs = require('fs');
const path = require('path');

// Retrieve environment variables
const repoName = process.env.GITHUB_REPOSITORY.split('/')[1];
const runNumber = process.env.GITHUB_RUN_NUMBER;
const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');

// Generate unique build name
const buildNumber = `${repoName}_${runNumber}_${date}`;
const runId = runNumber;

// Output to the GitHub environment
const envFilePath = process.env.GITHUB_ENV;

// Append the variables to the GitHub environment file
fs.appendFileSync(envFilePath, `BROWSERSTACK_BUILD_NAME=${buildNumber}\n`);
fs.appendFileSync(envFilePath, `CICD_RUN_ID=${runId}\n`);

console.log(`Generated build number: ${buildNumber}`);
console.log(`Generated run ID: ${runId}`);