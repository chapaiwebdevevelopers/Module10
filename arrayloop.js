const numbers =[67,57,465,35,36,27,38,48];

// by using for of loop 
for (let number of numbers){
    console.log("My Current Print is:",number);
}
// by using for loop 

for(let i=0 ; i< numbers.length;i++){
    console.log("iteration:",i,"value is",numbers[i]);
}
// by using while loop
let i=0;
while (i < numbers.length){
    console.log(numbers[i]);
    i++;
}