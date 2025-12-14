// TITLE : find the odd int
// PROMPT : given an array of integers, find the one that appears an odd number of times. there will always be only one integer that appears an odd number of times. examples: [7] should return 7, because it occurs 1 time (which is odd). [0] should return 0, becuase it occurs 1 time (which is odd). [1, 1, 2] should return 2, because it occurs 1 time (which is odd). [0, 1, 0, 1, 0] should return 0 because it occurs 3 times (which is odd). [1, 2, 2, 3, 3, 3, 4, 3, 3, 3, 2, 2, 1] should return 4, because it appears 1 time (which is odd).

// pseudocode :
// START FUNCTION (takes array)

//     START FOR LOOP (check each index i in array)
//         (VAR) count = 0 (initialize count to 0)

//         START FOR LOOP (check each index j in array)
//             START IF (check if array[i] equals array[j])
//                 count += 1 (increment count)
//             END IF
//         END FOR

//         START IF (check if count is odd)
//             RETURN array[i]
//         END IF
//     END FOR

// END FUNCTION

function findOdd(arr) {
  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count % 2 !== 0) {
      return arr[i];
    }
  }
}

// REFLECTION : this one was pretty hard for me because i needed to figure out a way to count how many times each number appeared in the array. after a while, i realized i could just use nested loops to compare each element with every other element. once i had the count for each number, i just needed to check if it was odd and return that number. overall, it took me a bit of time to figure out the logic for my pseudocode, but once i did, the coding part was pretty straightforward.
