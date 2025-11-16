// Example code with questionable patterns for testing

var globalCounter = 0;

function processUserData(data) {
    console.log('Processing:', data);
    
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

async function fetchData(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

function calculateTotal(a, b, c, d, e, f, g, h, i, j) {
    return a + b + c + d + e + f + g + h + i + j;
}

const x = 1;
const y = 2;
const data2 = x + y;
const temp = data2 * 2;
const finalResult = temp ? temp : null;

console.log(finalResult);
console.log('Debug info');
console.log('More debug');
console.log('Even more debug');
