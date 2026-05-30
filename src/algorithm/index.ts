//soal 1
export function soal1(str: string): string {
    const letters = str.replace(/[0-9]/g, '');
    const numbers = str.replace(/[^0-9]/g, '');
    
    const reversedLetters = letters.split('').reverse().join('');
    return reversedLetters + numbers;
}

console.log('--- Soal 1 ---');
console.log('Input: NEGIE1');
console.log('Output:', soal1("NEGIE1")); 
console.log('\n');

//soal 2
export function soal2(sentence: string): string {
    const words = sentence.split(' ');
    let longestWord = "";
    
    for (const word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord;
}

console.log('--- Soal 2 ---');
const sentence = "Saya sangat senang mengerjakan soal algoritma";
const longestWord = soal2(sentence);
console.log(`Input: "${sentence}"`);
console.log(`Output: ${longestWord}: ${longestWord.length} character`); 
console.log('\n');


//soal 3
export function soal3(input: string[], query: string[]): number[] {
    return query.map(q => input.filter(i => i === q).length);
}

console.log('--- Soal 3 ---');
const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];
console.log('INPUT:', INPUT);
console.log('QUERY:', QUERY);
console.log('Output:', soal3(INPUT, QUERY)); 
console.log('\n');


//soal 4
export function soal4(matrix: number[][]): number {
    let diag1 = 0;
    let diag2 = 0;
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        diag1 += matrix[i][i]; 
        diag2 += matrix[i][n - 1 - i]; 
    }

    return Math.abs(diag1 - diag2);
}

console.log('--- Soal 4 ---');
const Matrix = [
    [1, 2, 0], 
    [4, 5, 6], 
    [7, 8, 9]
];
console.log('Matrix:', Matrix);
console.log('Output:', soal4(Matrix));
console.log('\n');