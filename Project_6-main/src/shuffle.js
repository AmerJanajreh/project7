//TODO
//Note: You will not be able to run parcel without first fixing these errors
//Note: Complete TODO in utilityRenderFunctions.js first. 
// Check for ESLint errors and format with Prettier.
// This function is responsible for shuffling the flashcards.
// While the function is mostly correct, there are some errors.
// Use ESLint to identify the errors and Prettier to format the code.

export function shuffle(array) {
 
  const arr = [...array];


  for (let i = arr.length - 1; i > 0; i--) {
 
    const j = Math.floor(Math.random() * (i + 1));

   
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}
