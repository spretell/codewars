// TITLE : convert a string to an array
// PROMPT : write a function to split a string and convert it into an array of words

// pseudocode:
// START FUNCTION (string)
//     (VAR) result = (METHOD) string.split(" ") => separate by spaces
//     RETURN result;
// END FUNCTION

function stringToArray(string) {
  const result = string.split(" ");
  return result;
}

// REFLECTION : at first i thought this would be completely easy because i already knew of the split method. one issue i had done was at first i had created an empty array called 'result =[];' and then i was attempting to push the split string into that empty array. what i failed to realize was that the split method already returns an array so it wasnt necessary. it kept pushing the entire string (not just words) into result and it would be incorrect. this is now the updated version that works: no empty initialized array; just simply storing the method in the result.
