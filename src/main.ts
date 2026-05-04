import { merge } from "./merge.js";

const collection_1 = [1, 4, 8];
const collection_2 = [10, 7, 5, 2];
const collection_3 = [0, 3, 6, 9];

const merged = merge(collection_1, collection_2, collection_3);
console.log(merged);
