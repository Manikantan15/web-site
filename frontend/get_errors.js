const { exec } = require('child_process');
const fs = require('fs');

exec('npx tsc --noEmit', { cwd: __dirname }, (error, stdout, stderr) => {
  fs.writeFileSync('tsc_output.txt', stdout + '\n' + stderr);
  console.log('done tsc');
});

exec('npm run lint', { cwd: __dirname }, (error, stdout, stderr) => {
  fs.writeFileSync('lint_output.txt', stdout + '\n' + stderr);
  console.log('done lint');
});
