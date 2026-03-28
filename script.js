/*let n=parseInt(prompt("enter the integer"));
for(let i=n-1;i>0;i--){
    n= n*i;
}
console.log(n);*/
/*
let rows=parseInt(prompt("Enter no of rows you want:"));
let pattern="";
// for(let i=1;i<=rows;i++){
//      pattern += "*";
//     console.log(pattern);
// }

for(let i=1;i<=rows;i++){

    str="";
for(let j=2;j<=i;j++)
    str+="*";

console.log(str);

   // console.log("*");
}
*/
//20 Feb 2026 work----!
/*function add(x, y){
 let result = x+y;
console.log(x+y);
}
let data=add(55, 4687);
console.log(data);
*/
let data=10;
function display(){
    console.log("Display function");
}
data=display;
data();
display();


let tthis=[54,545,97,45]; 
console.log(typeof(tthis[3]));

tthis.splice(3,1,78,90);
console.log(tthis);
