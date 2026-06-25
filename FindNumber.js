let arr=[1,2,3,4,5];

let M=2;

let found=false;

for(let i=0;i<arr.length;i++){

if(arr[i]===M){
found=true;
break;
}

}

if(found)
console.log("YES");

else
console.log("NO");