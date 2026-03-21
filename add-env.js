const { execSync } = require('child_process');
const fs = require('fs');

const envFile = fs.readFileSync('.env.local', 'utf8');
const lines = envFile.split('\n');

for (const line of lines) {
  if (!line.trim() || line.startsWith('#')) continue;
  const splitIdx = line.indexOf('=');
  if (splitIdx === -1) continue;
  const key = line.slice(0, splitIdx).trim();
  const val = line.slice(splitIdx + 1).trim();
  
  console.log(`Adding ${key}...`);
  try {
    execSync(`npx --yes vercel env add ${key} production,preview,development`, {
      input: val,
      stdio: ['pipe', 'inherit', 'inherit'],
    });
  } catch (err) {
    console.error(`Failed to add ${key}`);
  }
}
console.log('All env vars added.');
