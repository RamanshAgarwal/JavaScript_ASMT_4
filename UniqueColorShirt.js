let arr=[3,2,4,1,2,3];

let obj={};

for(let i=0;i<arr.length;i++){

obj[arr[i]]=(obj[arr[i]]||0)+1;

}

let unique=0;

for(let key in obj){

if(obj[key]===1)
unique++;

}

console.log(unique);