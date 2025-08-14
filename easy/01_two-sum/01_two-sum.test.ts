import { twoSum } from './01_two-sum';

describe('1. Two Sum', () => {
    test('Example 1: nums = [2,7,11,15], target = 9', () => {
        const nums = [2, 7, 11, 15];
        const target = 9;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([0, 1]));
    });

    test('Example 2: nums = [3,2,4], target = 6', () => {
        const nums = [3, 2, 4];
        const target = 6;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([1, 2]));
    });

    test('Example 3: nums = [3,3], target = 6', () => {
        const nums = [3, 3];
        const target = 6;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([0, 1]));
    });

    test('Negative numbers: nums = [-1,-2,-3,-4,-5], target = -8', () => {
        const nums = [-1, -2, -3, -4, -5];
        const target = -8;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([2, 4]));
    });

    test('With zero: nums = [0,4,3,0], target = 0', () => {
        const nums = [0, 4, 3, 0];
        const target = 0;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([0, 3]));
    });

    test('Large numbers: nums = [1000000,999999,1,2], target = 1999999', () => {
        const nums = [1000000, 999999, 1, 2];
        const target = 1999999;
        const result = twoSum(nums, target);
        expect(result).toEqual(expect.arrayContaining([0, 1]));
    });
});