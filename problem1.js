// TITLE : calculate average
// PROMPT : write a function which calculates the average of the numbers in a given array

// pseudocode :
// START FUNCTION (takes arr)
//     (VAR) sum = 0;

//     START IF (arr.length === 0)
//         RETURN 0 (stop function)
//     ELSE
//         START FOR LOOP (loop through each index)
//             sum += arr[i] (add each index)
//         END FOR
//     END IF

//     (VAR) result = sum / arr.length
//     RETURN result
// END FUNCTION

function calcAverage(arr) {
  let sum = 0;
  if (arr.length === 0) {
    return 0;
  } else {
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
  }
  const result = sum / arr.length;
  return result;
}

// REFLECTION : this problem felt a little difficult at first and i didn't know exactly where to start. using pseudocode definitely helped me out, but i noticed i had constantly went back to update or change it once i started coding. i also was unsure at first whether to return 0 for an empty array or whether to use break; or simply just return;
