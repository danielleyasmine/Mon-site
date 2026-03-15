// vote.js

let vote1 = 0;
let vote2 = 0;

function voteMiss1() {
    vote1++;
    document.getElementById("result1").innerHTML = vote1 + " votes";
}

function voteMiss2() {
    vote2++;
    document.getElementById("result2").innerHTML = vote2 + " votes";
}
