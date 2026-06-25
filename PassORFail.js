let arr=[13,89,45,98,67,45,54];

let pass=true;

for(let i=0;i<arr.length;i++){

if(arr[i]<32){
pass=false;
break;
}

}

if(pass)
console.log("YES");

else
console.log("NO");