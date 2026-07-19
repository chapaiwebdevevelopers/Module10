const friends=["Sohel","Kabir","Alam","Raj","Abdur"];
console.log("The main Array is : ",friends);

// Push =>  add the new item in Last position
friends.push("Last-item");
console.log("Last item added : ",friends);

// pop => Remove the Last Item from the Array and Store the removed item in a variable named as firstPop
const lastItem = friends.pop();
console.log("The Last item removed and item is :",lastItem,"     The new Array is: ",friends);
// Shift => Remove the First Item from the Array and store the value
const firstItem= friends.shift("FirstItem");
console.log("the First removed item is ", firstItem,"     The After removing the First item then The new array is ", friends);

// unshift => Add the Item in First position in the Array
 friends.unshift("newItem")
 console.log("after adding new item as newItem then the array is :",friends);


