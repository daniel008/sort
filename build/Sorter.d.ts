interface Sortable {
    compare(leftIndex: number, rightIndex: number): boolean;
    swap(leftIndex: number, rightIndex: number): void;
    get length(): number;
}
export declare class Sorter {
    collection: Sortable;
    constructor(collection: Sortable);
    sort(): void;
}
export {};
//# sourceMappingURL=Sorter.d.ts.map