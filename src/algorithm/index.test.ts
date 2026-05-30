import { 
    soal1, 
    soal2, 
    soal3, 
    soal4 
} from './index';
import { describe, it, expect } from '@jest/globals';

describe('Algoritma Test Cases', () => {

    describe('Soal 1', () => {
        it('should reverse the alphabet but keep the number at the end', () => {
            expect(soal1('NEGIE1')).toBe('EIGEN1');
            expect(soal1('JOVI2026')).toBe('IVOJ2026');
        });
    });

    describe('Soal 2', () => {
        it('should return the word in a sentence', () => {
            const sentence = "Saya sangat senang mengerjakan soal algoritma";
            expect(soal2(sentence)).toBe('mengerjakan');
        });

        it('should return the first word if there are multiple words with the same max length', () => {
            const sentence = "Buku ini sama panjang";
            expect(soal2(sentence)).toBe('panjang');
        });
    });

    describe('Soal 3', () => {
        it('should return the correct frequency of queries in the input array', () => {
            const INPUT = ['xc', 'dz', 'bbb', 'dz'];
            const QUERY = ['bbb', 'ac', 'dz'];
            expect(soal3(INPUT, QUERY)).toEqual([1, 0, 2]);
        });
    });

    describe('Soal 4', () => {
        it('should return the correct absolute difference of diagonals', () => {
            const Matrix = [
                [1, 2, 0], 
                [4, 5, 6], 
                [7, 8, 9]
            ];
            expect(soal4(Matrix)).toBe(3);
        });

        it('should handle a 2x2 matrix correctly', () => {
            const Matrix2x2 = [
                [1, 2], 
                [3, 4]
            ];
            // Diag 1: 1 + 4 = 5
            // Diag 2: 2 + 3 = 5
            // Diff: 5 - 5 = 0
            expect(soal4(Matrix2x2)).toBe(0);
        });
    });

});