import { Sorter } from './Sorter.js';
export declare class NumbersCollection extends Sorter {
    data: number[];
    constructor(data: number[]);
    compare(leftIndex: number, rightIndex: number): boolean;
    swap(leftIndex: number, rightIndex: number): void;
    get length(): number;
}
//# sourceMappingURL=NumbersCollection.d.ts.map