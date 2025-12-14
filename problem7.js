// TITLE : odd or even ?
// PROMPT : given a list of integers, determind whether the sum of its elements is odd or even. give your answer as a string matching "odd" or "even". if the input array is empty consider it as: [0] (array with a zero).

// pseudocode :
// START FUNCTION (takes array)
//     (VAR) sum = 0 (init variable to hold sum)

//     START FOR LOOP (check each index)
//         SUM += arr[i] (add each index)
//     END FOR

//     START IF (check if even)
//         RETURN "even"
//     ELSE
//         RETURN "odd"
//     END IF
// END FUNCTION

function oddOrEven(array) {
  let sum = 0;

  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  if (sum % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}

// REFLECTION : this one was actually fairly easy for me despite being in ranked up mode. the only issue i had run across with, which seems to be a common issue with my code, is that i keep returning my results IN the foor loop, when it should be outside the for loop. another thing is that i added an unnessary check for if the array was empty. i forgot to realize that even an empty array has the sum of 0, which already behaves like an even array.
