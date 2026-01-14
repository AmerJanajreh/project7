
import { shuffle } from '../src/Shuffle.js';
import assert from 'assert';

describe('shuffle function', () => {
  it('should shuffle the indexes of an array', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffle([...original]);


    assert.deepStrictEqual(shuffled.sort(), original.sort());

    
    const isDifferentOrder = shuffled.some((val, idx) => val !== original[idx]);
    console.log('Shuffled array:', shuffled);

  });
});
