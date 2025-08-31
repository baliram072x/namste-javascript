/*
Q. given an array of strings , prints all the unique string in the array

eg., ["abc", "hello" ,'c', 'd' ,"abc" ,'c' , "d"]

ans ---> abc
         hello     print all unique strings  
         c
         d
*/


let arr = ["abc", "hello" ,'c', 'd' ,"abc" ,'c' , "d"];
let obj ={};

for(const element of arr){
    if(!obj[element]){
        obj[element]=true;
    }
}

for (const key in obj ){
    console.log(key)
}