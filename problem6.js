// TITLE : sort the odd
// PROMPT : you will be given an array of numbers. you have to sort the odd numbers in ascending order while leaving the even numbers at their original positions

// pseudocode :
// START FUNCTION (takes arr)
//     (VAR) oddNumbers = [] (init empty arr)

//     START FOR LOOP (checks each number in arr)
//         START IF (check is number not fully divisible by 2)
//         (METHOD) oddNumbers.push(number)
//         END IF
//     END FOR

//     SORT oddNumbers into ascending order

//     START FOR LOOP (checks each number in arr)
//         START IF (check is number not fully divisible by 2)
//         (METHOD) replace number with next number from oddNumbers
//         END IF
//     END FOR

//     RETURN arr
// END FUNCTION

function sortArray(array) {
  let oddNumbers = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
      oddNumbers.push(array[i]);
    }
  }

  oddNumbers.sort((a, b) => a - b);

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
      array[i] = oddNumbers.shift();
    }
  }
  return array;
}

// REFLECTION : i took a bit more time with this one. previously i tried to do more ranked up problems but skipped them because i had no idea where to even start. however, this one i did want to attempt since some of the whiteboarding questions were a bit similar to this. one issue i kept running across was what to do (in coding words) to organize the oddNumbers array once i sorted it in ascending order. after a while of thinking about it, i realized whenever i encountered an odd number in the original array, i could just replace it with the next number from the sorted oddNumbers array. this allowed me to maintain the original positions of even numbers while sorting the odd numbers. it also took me a while because i had to look up methods for this, and that's when i came across shift, which removes and returns the first element of an array.
