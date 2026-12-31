const min = 0;
const max = 20;

let c = Math.floor(Math.random() * max);
let i;
let iswinner = false;
let run = true;

let level = prompt(`
    1. easy (5 chances)
    2. medium (4 chances)
    3. hard (3 chances)
`)

if (level == 1 || level == "easy" ) i = 5; 
else if (level == 2 || level == "medium") i = 4; 
else if (level == 3 || level == "hard" ) i = 3; 
else run = false;

level = i;

if (run){
    while (i){
        let guess = +prompt(`enter a number\nround${level - i + 1}`)
        if (0 <= guess && guess <= 20){
            if (guess == c) {
            alert("you win \n game over")
            iswinner = true;
            break;
        }
        else if (guess < c){
            alert(`enter higher number\nyou have ${i - 1} another chances`)
        }
        else{
            alert(`enter lower number\nyou have ${i - 1} another chances`)
        }
        i--;
} else {
            alert(`enter a number between 0 to 20\nyou have ${i} another chances`)
        }
        // alert(`you have ${i} another chances`)
    } 
    if (!iswinner){
        alert("game over")
    }
} else {
    alert("enter valid input")
}