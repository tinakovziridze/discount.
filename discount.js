let isAdult = true;
let isMember = true;

console.log(isAdult && isMember)
isMember = false
console.log(isAdult && isMember)
isAdult = false;
isMember = true;
console.log(isAdult && isMember);
isMember = false;
console.log(isAdult && isMember)
// free entry
let age = 16
isMember = true;
console.log (age< 18 || isMember);
isMember = false;
console.log ( age < 18 || isMember);

age = 20;
isMember = true;
console.log(age< 18 || isMember);
isMember = false;
console.log(age< 18 || isMember);

//access
let isBlocked = true;
console.log(!isBlocked);
isBlocked = false;
console.log(!isBlocked);