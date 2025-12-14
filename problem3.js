// TITLE : reversed strings
// PROMPT : complete the solution so that it reeverses the string passed into it

//pseudocode :
// START FUNCTION (takes str)
//     (VAR) result = (METHOD) str.split("") (separate characters into arr)
//     REVERSE result
//     (VAR) result = result.join("") (join chars together as string)
//     RETURN RESULT
// END FUNCTION

function solution(str) {
  let result = str.split("").reverse().join("");
  return result;
}

// REFLECTION : i messed up originally because i had thought i could somehow push the backwards string into an emtpy string variable. i forgot that pushing only applies to arrays. i had originally set result to "", thinking the push method would apply. this time around i had stores the split string itself as result to start, then later joined it back again after reversing. this time i also wanted to attempt putting all methods in one line since i'm used to putting them on separate lines.
