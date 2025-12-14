// TITLE : find the smallest integer in the array
// PROMPT : given an array of integers your solution should find the smallest integer

// pseudocode:
// START FUNCTION (takes arr)
//     (VAR) smallest = arr[0] (first element of arr)
//     START FOR LOOP (check each number in arr)
//         START IF (number in arr < smallest)
//             (VAR) smallest = number in arr
//         END IF
//     RETURN smallest
// END FUNCTION

function findSmallestInt(arr) {
  let smallest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }
  return smallest;
}

// REFLECTION : this one took me a bit because of formatting issues. i kept putting the return statement inside the for loop by mistake, which caused it to only check the first number in the array. once i moved it outside the loop it worked fine. overall the logic was pretty simple, just checking each number against the current smallest number and replacing it if a smaller number is found.
