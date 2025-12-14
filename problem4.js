// TITLE : are you playing banjo ?
// PROMPT : create a function which answers the question "Are you plahying banjo ?". if your name starts with the letter 'R' or lower case 'r' you are playing banjo! the function takes a name as its only argument and returns one of the follow strings: (1) name + " plays banjo" (2) name + " does not play banjo"

// pseudocode:
// START Function(takes name)
//     START IF (name[0] === "R" OR "r")
//         RETURN name + " plays banjo"
//     ELSE
//         RETURN name + " does not play banjo"
//     END IF
// END FUNCTION

function areYouPlayingBanjo(name) {
  if (name[0] === "r" || name[0] === "R") {
    return name + " plays banjo";
  } else {
    return name + " does not play banjo";
  }
}

// REFLECTION : this one actually wasn't hard at all for me. i realize that maybe i could have done it differently, perhaps with a .tolowercase method; however, this one works just as well
