// Example usage of Reverse Stack Overflow

import ReverseStackOverflow from './index.js';

const analyzer = new ReverseStackOverflow();

// Example 1: Analyze some questionable code
const badCode = `
function processData(data) {
  var result = [];
  for (var i = 0; i < data.length; i++) {
    if (data[i]) {
      if (data[i].value) {
        if (data[i].value > 0) {
          result.push(data[i].value * 2);
        }
      }
    }
  }
  return result;
}
`;

console.log('🔍 Analyzing questionable code...\n');

const result = await analyzer.analyzeCode(badCode, 'bad-example.js', {
  language: 'JavaScript',
  purpose: 'Data processing function'
});

if (result.success) {
  console.log('📋 Questions from the AI:\n');
  console.log(result.questions);
} else {
  console.error('Error:', result.error);
}

// Example 2: Analyze multiple files
console.log('\n\n' + '='.repeat(60));
console.log('Analyzing multiple files...');
console.log('='.repeat(60) + '\n');

const files = [
  {
    code: 'const x = 1; const y = 2; const z = x + y;',
    filename: 'simple.js',
    context: { language: 'JavaScript' }
  },
  {
    code: 'function foo(a,b,c,d,e,f,g,h) { return a+b+c+d+e+f+g+h; }',
    filename: 'too-many-params.js',
    context: { language: 'JavaScript', purpose: 'Sum function' }
  }
];

const results = await analyzer.analyzeMultipleFiles(files);

results.forEach((r, i) => {
  console.log(`\n📄 File ${i + 1}: ${r.filename}`);
  console.log('-'.repeat(60));
  if (r.success) {
    console.log(r.questions);
  } else {
    console.error('Error:', r.error);
  }
});
