import { Sorter } from './Sorter.js';
import { NumbersCollection } from './NumbersCollection.js';
import { CharactersCollection } from './CharactersCollection.js';
import { LinkedList } from './LinkedList.js';

const numbersCollection = new NumbersCollection([10, 3, -5, 0]);
numbersCollection.sort();

// const sorter = new Sorter(numbersCollection);
// sorter.sort();
console.log(numbersCollection.data);

const charactersCollection = new CharactersCollection('Xaayb');
charactersCollection.sort();
// const sorter = new Sorter(charactersCollection);
// sorter.sort();
console.log(charactersCollection.data);

const linkedList = new LinkedList();
linkedList.add(50);
linkedList.add(-10);
+linkedList.add(-3);
linkedList.add(0);

// const sorter = new Sorter(linkedList);
// sorter.sort();
linkedList.sort();
linkedList.print();
