export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;

  while (
    i < collection_1.length ||
    j >= 0 ||
    k < collection_3.length
  ) {
    let minValue = Number.POSITIVE_INFINITY;
    let source: 1 | 2 | 3 | 0 = 0;

    if (i < collection_1.length && collection_1[i] < minValue) {
      minValue = collection_1[i];
      source = 1;
    }

    if (j >= 0 && collection_2[j] < minValue) {
      minValue = collection_2[j];
      source = 2;
    }

    if (k < collection_3.length && collection_3[k] < minValue) {
      minValue = collection_3[k];
      source = 3;
    }

    if (source === 1) {
      result.push(collection_1[i]);
      i += 1;
      continue;
    }

    if (source === 2) {
      result.push(collection_2[j]);
      j -= 1;
      continue;
    }

    if (source === 3) {
      result.push(collection_3[k]);
      k += 1;
    }
  }

  return result;
}
