let x ={
    name: "trupti" ,
    company : "microsoft" ,
    salary : 40000000 ,
    age : 30 ,
    city : "pune" ,
    team : "azure storage" ,
    designation : " softwear engineer"
}
//loop over an object
for(const entry of Object.entries(x)){
    console.log(entry)
}
// there is one more  way using for in loop 
//actually helps us too loop over keys 
for(const keys in x){
    console.log(keys, x[keys])
}