// interpolated string means we can embbed  expressions 
//directy inside string which ill be evaluated during runtime 

let name = "baliram";
let company ="amazon";
let years ="2 years"

let str =`${name} works in ${company} for more then ${years}`;
console.log(str)


let example =`interpolated example${2+3-9}`;
console.log(example)