// how about we somehow store frequency of each unique char
//we need a mapping based structure 

let str= "Trupti"
let freqmap={}; //initially empty

for (const char of str){
    if(freqmap[char]){
        freqmap[char] += 1;
    }else{
        //if not present add it
        freqmap[char]= 1
    }
}


console.log(freqmap)