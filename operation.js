const teamMembers=["sohel","raj","abdur","younus","rakib"];

/**
 * includes নির্দিষ্ট Value Array-এর মধ্যে আছে কিনা চেক করে
 * Case sensitive
 * Return value is Boolean => true or False
 * 
 */
// example of includes 
const captain = teamMembers[1];
if(teamMembers.includes(captain)){
    console.log("We will Playing the Match");
}
else {
    console.log("We Strike the match");
}

// Add two array by using concat 
let cricketTeams=["Panna","Juker","Alam"];
let mixTeam =cricketTeams.concat(teamMembers);
console.log(mixTeam);

// join() => it separate the element of array 
// it converts array to srting
let joinTeam=mixTeam.join(",");
console.log(joinTeam);
console.log(typeof(joinTeam));

// indexof() return the value of index position by searching text.
// if not contains then it return -1 
console.log(teamMembers.indexOf("dfd"));

// Array.isArray() check that it's array or not.
// it returns boolean value
console.log(Array.isArray(teamMembers));

//slice(startPosition, EndPosition)     divides the array in two

// the below Example trying to divide the teamMembers in two but there is 
// Fractional value but the index always take integer value.
const halfTeam= teamMembers.slice(0,teamMembers.length/2);
console.log(halfTeam);
console.log(teamMembers.length/2)

