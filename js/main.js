// Examples
// console.log(100_000); // 100000
// console.log(100000); // 100000
// console.log(5e4 + 5e4); // 100000

// // Your Solutions
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000
// console.log(); // 100000

// let flt = 10.4;

// console.log(Math.trunc(flt)); // 10
// console.log(+flt.toFixed()); // 10
// console.log(Math.round(flt)); // 10
// console.log(Math.floor(flt)); // 10
// console.log(parseInt(flt)); // 10
// 0 || 1 || 2 || 3 || 4

// let a = 20;
// let b = 30;
// let c = 10;

// console.log(a < b && a > c || a != b); // true
// console.log(a < b && a > c); // true
// console.log(!(a > b) && !(a > b) && !(a < c) && !(a < c)); // true
// let num2 = 20; // "020"
// let num1 = 9; // "009"
// if (num2 > 10 && num2<100 ){
//     console.log("0"+num2)
// }else{
//     console.log('00'+ num1)
// }
// // // Test Case 1


// // // Test Case 2


// // // Test Case 3
// // let num = 110; // "110"




// Edit What You Want Here

// let num1 = 10;
// let num2 = 9;
// let num3 = 10;
// let num4 = 32;


// // Condition 1

// if (num1 > num2) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 2

// if (num1 > num2 && num1 < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 3

// if (num1 > num2 && num1 === num3) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 4

// if ((num1 + num2) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 5

// if ((num1 + num3) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 6

// if ((num1 + num2 + num3) < num4) {
//   console.log("True");
// } else {
//   console.log("False");
// }

// // Condition 7

// if (num4 - (num1 + num3) + num2 === 21) {
//   console.log("True");
// } else {
//   console.log("False");
// 0


// let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
// let num = 3;

// myFriends.pop()
// console.log(myFriends); // ["Ahmed", "Elham", "Osama"];
// // Method 1
// myFriends.length=num ;
// console.log(myFriends); // ["Ahmed", "Elham", "Osama"];

// Method 2

// let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// // Write Your Code Here
// friends.pop();
// friends.shift();
// console.log(friends); // ["Eman", "Osama"]


// let arrOne = ["C", "D", "X"];
// let arrTwo = ["A", "B", "Z"];
// let finalArr = arrOne.concat(arrTwo);

// // Write One Single Line Of Code

// console.log(finalArr.sort().reverse()); // ["Z", "X", "D", "C", "B", "A"]

// let website = "Go";
// let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];

// console.log(`${words[2][0].slice(2,6).toUpperCase()}`); // ZERO

// let arr1 = ["A", "C", "X"];
// let arr2 = ["D", "E", "F", "Y"];
// let allArrs = arr1.concat(arr2);

// // Your Code Here

// console.log(allArrs.sort().join("").slice(4,7).toLowerCase()); // fxy


// let needle = "JS";
// let haystack = ["PHP", "JS", "Python"];
// if(haystack.includes(needle)){
//     console.log ("Found")
// }

// if(haystack.indexOf(needle)){
//     console.log ("Found")
// }
// if(haystack[1]===needle){
//     console.log ("Found")
// }
// // Write 3 Solutions

// let zero = 0;
// let counter = 3;
// let my = ["Ahmed", "Mazero", "Elham", "Osama", "Gamal", "Ameer"];
// let zero=0;
// let counter=3;
// let my=["ta" ,"mazero","Elham","osama","gamal","Ameer"]
// console.log(`${my[1][4]}${my[1][5].toUpperCase()}`)

 // ["Elham", "Mazero"]


//  let start = 10;
//  let end = 0;
//  let stop = 3;
 
// for(start;start>end;--start){
//     if(start<10){
//         console.log(`0${start}`)
//     }else{
//         console.log(start)
//     }
//     if(start===stop){
//       break
//     }
    
// }

// let start = 1;
// let end = 6;
// let breaker = 2;

// for(start;start<=end;++start){
//    console.log(start)
//     for(start;start<=end;++start){
//         console.log(`-- ${breaker}
// -- ${breaker*2}`)
// break;
//     }
// }

// let index = 10;
// let jump = 2;

// for (index;;index-=2) {
//   console.log(index);
//   if(index===4){
//     break
//   }
// }

// let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
// let letter = "a";
// let Y=1;

// for(let i=0; i<friends.length; i++ ){
//     if(friends[i].charAt(0)===letter.toLocaleUpperCase()){
//         continue;
//     }
//     console.log(`"${Y} => ${friends[i]}"`);
//     Y++;
// }

// let start = 0;
// let swappedName = "elZerO";
// let x=" ";
// for(let i=0 ; i<swappedName.length; i++){
//     if(swappedName[i]===swappedName[i].toLowerCase()){
//         x+=(swappedName[i].toUpperCase());
//     }else if (swappedName[i]===swappedName[i].toUpperCase()){
//        x+=(swappedName[i].toLowerCase());
//     }
// }
// console.log(x)

// let start = 0;
// let mix = [1, 2, 3, "A", "B", "C", 4];
// for(let i=0;i<mix.length;){
//     i++;
//     if(typeof mix[i]==="number"){
//         console.log(mix[i]);
//     }
// }

// let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
// let index = 0;
// let counter = 0;

// while(index<friends.length){
//     if(friends[index].startsWith("A") || typeof friends[index]==="number"){
//                  index++;
//                 continue;  
//             }
                
//                 console.log(`"${++counter} => ${friends[index]}"`);
//                 index++;
// }

// function sayHello(theName, theGender) {
//     if(theGender==="Male"){
//         console.log(`Hello Mr ${theName}`)
//     }else if(theGender==="Female"){
//         console.log(`Hello Miss ${theName}`)
//     }else{
//         console.log(`Hello ${theName}`)
//     }
//   }
//   sayHello("Osama", "Male"); // "Hello Mr Osama"
//   sayHello("Eman", "Female"); // "Hello Miss Eman"
//   sayHello("Sameh"); // "Hello Sameh"

// function calculate(firstNum, secondNum, operation) {
//     if(operation==="add"){
//         console.log(firstNum + secondNum);
//     }else if(operation==="subtract"){
//         console.log(firstNum - secondNum);
//     }else if(operation==="multiply"){
//         console.log(firstNum * secondNum);
//   }else if(secondNum===undefined){
//     console.log("Second Number Not Found");
// }else {
//     console.log(firstNum + secondNum);
// }
// }
  
//   // Needed Output
//   calculate(20); // Second Number Not Found
//   calculate(20, 30); // 50
//   calculate(20, 30, 'add'); // 50
//   calculate(20, 30, 'subtract'); // -10
//   calculate(20, 30, 'multiply'); // 600

// 2502541

// function ageInTime(theAge) {
//     if(theAge<10 || theAge>100){
//         console.log('Age Out Of Range');
//     }else{
//     console.log(`${theAge}` * 12);
//     console.log(`${theAge}` * 12 * 4);
//     console.log(`${theAge}` * 12 * 4 * 7 );
//     console.log(`${theAge}` * 12 * 4 * 7 * 24);
//     console.log(`${theAge}` * 12 * 4 * 7 * 24 * 60);
//     console.log(`${theAge}` * 12 * 4 * 7 * 24 * 60 * 60);
//     }
   
//   }
//   ageInTime(110); 
//   ageInTime(38); 

// function createSelectBox(startYear, endYear) {
//     document.writeln(`<select>`);
//     for(let i=startYear; i<=endYear; i++){
//         document.writeln(`<option value="${i}">${i}</option>`)
        
//     }
//     document.writeln(`</select>`)
//   }
//   createSelectBox(2000, 2021);
// function cal (...a){
//    let t;
//    for(let i=0;i<a.length;i++){
//     if(typeof a[i]==="string"){
//         continue;
//     }else{
//          t=parseInt(a[i-1])* parseInt(a[i]);
//     }
   
//    }
//     console.log(t)  
// }

// cal(10, 20); // 200
// cal("A", 10, 30); // 300
// cal(100.5, 10, "B"); // 1000


// if(typeof a===String){
//     continue;
// }else{
// boolean




//   function checkStatus(a, b, c) {
//    let name;
//    let age;
//    let aa;
    
//   }
//   // Needed Output
//   checkStatus("Osama", 38, false); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// //   checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// //   checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// //   checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"


// function getDetails(zName, zAge, zCountry) {
//     function namePattern() {
//         return` Hello ${zName.slice(0,zName.indexOf(" "))}${zName.substr(zName.indexOf(" "),2).toUpperCase()}`;
//     }
//     function ageWithMessage() {
//         return`Your Age Is ${parseInt(zAge)}`;
//     }
//     function countryTwoLetters() {
//         return `You Live In ${zCountry.slice(0,2)}`; // نعيد رسالة البلد
//     }
//     function fullDetails() {
//         return ` ${namePattern()}, ${ageWithMessage()}, ${countryTwoLetters()}`; 
//     }
//     return fullDetails(); 
//   }
//   console.log(getDetails("Osama Mohamed", "22 Is My Age", "Egypt"));
//   console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));


// let itsMe = _ =>`Iam A Normal Function`;
//   console.log(itsMe()); // Iam A Normal Function



//   let urlCreate=(protocol, web, tld) =>`${protocol}://www.${web}.${tld}`;  
// console.log(urlCreate("https", "elzero", "org")); // https://www.elzero.org

  

//   let checker = zName => status => salary => status === "Available" ? `${zName}, My Salary Is ${salary}` : `Iam Not Avaialble`;

  
//   console.log(checker("Osama")("Available")(4000)); // Osama, My Salary Is 4000
//   console.log(checker("Ahmed")("Not Available")()); // Iam Not Avaialble


// function specialMix(...data) {
//     let t=0;
//     for(let i=0 ; i<data.length;i++){
//         if(isNaN(parseInt(data[i]))===false){
//             t+=parseInt(data[i]);
//         }
//     }
//     if(t===0){
//         return `All Is Strings`
//     }
//     return(t);
//   }
  
//   console.log(specialMix(20, 30, 30)); // 60
//   console.log(specialMix("10Test", "Testing", "20Cool")); // 30
//   console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
//   console.log(specialMix("Test", "Cool", "Test")); // All Is Strings


// let names=(...a) => `String [${a.join("],[")}] => Done`
// console.log(names("n","bb","gg","ll"));



// let mynumber=[20,50 ,10 ,60];
// function calc(one,tow,...nums){
//     return nums[+(!Array.isArray(mynumber))]+one+tow;
// }
// console.log(calc(20,50 ,10 ,60));

// let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

// let t= mix.map(function v(ele){
//     return isNaN(ele)?ele : "";
// }).join("");
// console.log(t)

// let myString = "EElllzzzzzzzeroo";

// let t=myString.split("").filter(function(ele,index){
//     return myString.indexOf(ele)===index;
// }).reduce(function(acc,ff){
//     return acc+ff;
// })
// console.log(t)
// Elzero

// let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

// let t=numsAndStrings.filter(function(ele){
//     return !isNaN(ele)?ele:"";
// }).map(function (ele){
//     return -ele;
// });
// console.log(t)

// // [-1, -10, 10, 20, -5, -3]


// let nums = [2, 12, 11, 5, 10, 1, 99];

// let t=nums.reduce(function(acc,cureent){
//     if(cureent%2==0){
//         return acc*cureent;
//     }else{
//         return acc + cureent;
//     }
// },1);
// console.log(t)

// // 500


// let myArray = ["E", "l", "z", ["e", "r"], "o"];

// let t =myArray.reduce(function(acc,cureent){
//     return acc+cureent;
// }).split("").filter(function(ele){
//     return  ele!==','
// }).reduce(function(acc,cureent){
//     return acc+cureent
// })
// console.log (t);
// Elzero

// let myString="1,2,3,EE,l,z,e,r,o,_,w,e,b,_,S,c,h,o,o,l,2,0,z";
// let t=myString.split("").map(function(ele){
//     return ele!==','?ele:"";
// }).filter(function(ele){
//     return isNaN(parseInt (ele));
// }).reduce(function(acc,cureent){
//     return acc + cureent;
// }).slice(true, -isNaN(myString)).replaceAll("_"," ")
// console.log(t)


// Create Your Object Here

// let member = {
//     name : "Alzero",
//     age:38,
//     country:"Egypt",
//     fullDetails:function(){
//         return (`My Name Is ${this.name} My Age Is ${this.age} I Live in ${this.country}`)
//     }
   
// };
// console.log(member.name); // Elzero
// console.log(member.age); // 38
// console.log(member.country); // Egypt
// console.log(member.fullDetails());
// My Name Is Elzero, My Age Is 38, I Live in Egypt


// Method One
// Create Your Object Here



// let objMethodOne=new Object({
// property:"methode one "
// })
    


// console.log(objMethodOne.property); // "Method One"

// // Method Two
// // Create Your Object Here
// let objMethodTwo={}
// objMethodTwo.property="methode tow ";

// console.log(objMethodTwo.property); // "Method Two"

// // Method Three
// // Create Your Object Here
// let objMethodThree={}
// objMethodThree["property"]="methode three ";

// console.log(objMethodThree.property); // "Method Three"

// // Method Four
// // Create Your Object Here
// objMethodFour=Object.create({})
// objMethodFour.property="Method Four"
// console.log(objMethodFour.property); // "Method Four".






// let a = 1;

// let threeNums = {
//   b: 2,
//   c: 3,
//   d: 4,
// };

// let twoNums = {
//   e: 5,
//   f: 6,
// };

// // Create Your Object Here in One Line3

// let finalObject=Object.assign({},{a},threeNums,twoNums);

// console.log(finalObject);

/*
  a: 1
  b: 2
  c: 3
  d: 4
  e: 5
  f: 6
*/



// The Object To Work With
// let myFavGames = {
//   "Trinity Universe": {
//     publisher: "NIS America",
//     price: 40,
//   },
//   "Titan Quest": {
//     publisher: "THQ",
//     bestThree: {
//       one: "Immortal Throne",
//       two: "Ragnarök",
//       three: "Atlantis",
//     },
//     price: 50,
//   },
//   YS: {
//     publisher: "Falcom",
//     bestThree: {
//       one: "Oath in Felghana",
//       two: "Ark Of Napishtim",
//       three: "origin",
//     },
//     price: 40,
//   },
// };

// Code One => How To Get Object Length ?
// let objectLength = Object.keys(myFavGames).length;
// let game=Object.keys(myFavGames);

// for (let i = 0; i < objectLength; i++) {
//   console.log(`The Game Name ${game[i]}`);
//   console.log(`The Publisher Is ${myFavGames[game[i]]["publisher"]}`);
//   console.log(`The Price Is ${myFavGames[game[i]]["price"]}`);

//   // Check If Nested Object Has Property (bestThree)
//   if (Object.hasOwn(myFavGames[game[i]],"bestThree")) {
//     console.log("- Game Has Releases");
//     console.log(`First => ${myFavGames[game[i]]["bestThree"]["one"]}`);
//     console.log(`Second => ${myFavGames[game[i]]["bestThree"]["two"]}`);
//     console.log(`Third => ${myFavGames[game[i]]["bestThree"]["three"]}`);
//   }
//   console.log("#".repeat(20));
// }

// Ouput

// "The Game Name Is Trinity Universe"
// "The Publisher Is NIS America"
// "The Price Is 40"
// "####################"
// "The Game Name Is Titan Quest"
// "The Publisher Is THQ"
// "The Price Is 50"
// "- Game Has Releases"
// "First => Immortal Throne"
// "Second => Ragnarök"
// "Third => Atlantis"
// "####################"
// "The Game Name Is YS"
// "The Publisher Is Falcom"
// "The Price Is 40"
// "- Game Has Releases"
// "First => Oath in Felghana"
// "Second => Ark Of Napishtim"
// "Third => origin"
// "####################"

// let y=document.images;
// for(let i=0;i<y.length;i++){
//   y[i].src="https://elzero.org/wp-content/themes/elzero/imgs/logo.png";
//   y[i].alt="Elzero Logo"
//   y[i].style="background-color:blue";
// }


// let imag=document.querySelectorAll("img");
// for(let i=0;i<imag.length;i++){
//   if(imag[i].hasAttribute("alt")){
//     imag[i].alt="old"
//   }else{
//     imag[i].alt="Elzero New";
//   }
// }
// console.log(imag);


// let t=document.querySelector("input");
// let m=document.getElementsByClassName("result")[0];
// t.oninput=function value(){
//    m.innerHTML=`${t.value} USD Dollar = ${(t.value*15.6).toFixed(2)} Egyptian Pound`
// }

// let t=document.getElementsByClassName("one")[0];
// let m=document.getElementsByClassName("two")[0];
// t.title=t.className;
// m.title=m.className;

// t.textContent=t.className;
// m.textContent=`${m.className} ${m.attributes.length}`;








// let elnum=document.getElementsByName("elements")[0];
// let form=document.forms;
// let type=document.querySelector("select");
// let text=document.getElementsByName("texts")[0];
// let results=document.querySelector(".results");
// form[0].onsubmit=function(ele){
//    ele.preventDefault();
//   document.querySelectorAll(".box").forEach(ele => ele.remove());

//   for(let i=1;i<=elnum.value;i++){
//     my1=document.createElement(type.value);
//     let mytext=document.createTextNode(text.value);

//     my1.className="box";
//     my1.title="Element"
//     my1.id=`id-${i}`;

//      my1.style.display = "inline-block";
//         my1.style.width = "200px";
//         my1.style.margin = "20px";
//         my1.style.padding = "10px";
//         my1.style.color = "white";
//         my1.style.backgroundColor = "blue";
//         my1.style.textAlign = "center";
//         my1.style.borderRadius = ".5rem";

//     my1.appendChild(mytext);
//     results.appendChild(my1);


//   }
// };


// let input=document.querySelectorAll(".input");
// let submit=document.querySelector("[type='submit']");
// let box=document.querySelectorAll(".box");
// for(let i = 0; i < input.length; i++){
//     input[i].style.display = "block";
//     input[i].style.boxSizing = "border-box";
//     input[i].style.width = "250px";
//     input[i].style.padding = "10px";
//     input[i].style.margin = "15px auto";
//     input[i].style.borderRadius = ".5rem";
//     input[i].style.border = "1px solid black";
//   }
//   submit.style.backgroundColor = "gray";
//   submit.style.display = "block";
//   submit.style.width = "250px";
//   submit.style.padding = "10px";
//   submit.style.borderRadius = ".5rem";
//   submit.style.border = "none";
//   submit.style.margin = "15px auto";
//   submit.style.color = "white";





// let t=document.querySelector('p');
// t.remove();
// let s=document.getElementsByClassName("our-element")[0];
// let m =document.createElement("div");
// let n =document.createElement("div");
// n.textContent="start"
// m.textContent="end"
// n.className="start";
// n.title="start";
// n.setAttribute("data-value","Start")
// s.before(m);
// s.after(n);





// window.onload=function(){
//   let t =document.getElementsByClassName("open");
// for(let i=0 ;i<t.length;i++){
// if (t[i].textContent==="Elzero"){
//   window.open(t[i]);
// }
// }
// }



// let t = document.querySelector("span");
// t.nextSibling.remove();
// t.nextSibling.remove();
// t.remove();




// let t= document.body.children;

// [...t].forEach(el=>{
//   el.onclick=function(){
//   console.log(`this is ${el.tagName}`);
//   };
// });




//حل التحدي التاني
//  let add=document.querySelector(".classes-to-add");
// let remove=document.querySelector(".classes-to-remove");
// let current = document.querySelector("[title='Current']");
// let cls=document.querySelector(".classes-list div");

// function addrem(){

// document.querySelectorAll("span").forEach(el=>el.remove());

// for(let i=0; i<this.value.trim().split(" ").length;i++){
//    if (add.value) {
//     current.classList.add(add.value.toLowerCase().trim().split(" ")[i]);
//   }

//     if (remove.value) {
//     current.classList.remove(remove.value.toLowerCase().trim().split(" ")[i]);
//   }

  
// }
// this.value="";
// if(current.classList.length){
//   [...current.classList].sort().forEach(el => {
//     let clspan=document.createElement("span");
//     cls.appendChild(clspan);
//     clspan.textContent = el;
//   });
  
// }else cls.textContent="No Classes To Show";

// }
// add.onblur=addrem;
// remove.onblur=addrem;




// let pro=prompt("Print Number From – To","Example: 5-20");
// let pronum=pro.split("-").sort((a,b) => a - b);
// for(let i=+pronum[0];i<pronum[1];i++) {
//   console.log(i)
// }



// let t =document.querySelector("div");



// function vv(){
//   t.innerHTML-=1;
//   if(t.innerHTML==="0"){
//      clearInterval(b);
//    let m =window.open("","_blank","width=400,height=400,top=200");
   
//   }
  
// }
// let b=setInterval(vv,1000);





// let parent =document.createElement("div");
// let h1=document.createElement("h1");
// let p=document.createElement("p");
// let button=document.createElement("button");

// function popp(){
//   h1.textContent="wwwwwwwwwwwwwwwwwwwww";
// p.textContent="wwwwwwwww";
// button.textContent="close";
// parent.append(h1,p,button);
// document.body.append(parent);
// button.onclick=function(){
//   button.parentElement.remove();
// }
// }
// setTimeout(popp,5000);



// let t=document.querySelector("#color");
// let m=document.querySelector("#size");

// t.onchange=function(){
//   window.localStorage.setItem("color",t.value);
//   document.body.style.color=t.value;
// }

// m.onchange=function(){
//   window.localStorage.setItem("size",m.value);
//   document.body.style.fontSize=m.value;
// }

// document.body.style.color=window.localStorage.getItem("color");
// document.body.style.fontSize=window.localStorage.getItem("size");

// t.value=window.localStorage.getItem("color");
// m.value=window.localStorage.getItem("size");



// let m=document.querySelector("#one");
// let a=document.querySelector("#tow");
// let c=document.querySelector("#three");
// let select=document.querySelector("#group");



// m.onblur=function(){
// window.sessionStorage.setItem("input",m.value);
// };
// a.onblur=function(){
// window.sessionStorage.setItem("tow",a.value);
// };
// c.onblur=function(){
// window.sessionStorage.setItem("three",c.value);
// };

// select.onchange=function(){
// window.sessionStorage.setItem("group",select.value);
// };


// m.value=window.sessionStorage.getItem("input");
// a.value=window.sessionStorage.getItem("tow");
// c.value=window.sessionStorage.getItem("three");
// select.value=window.sessionStorage.getItem("group");







// function saveItemToLocalStorage(text ,buttonText){
//   let storitem=JSON.parse(window.localStorage.getItem("item")) || [];
//   storitem.push({text,buttonText});
//   window.localStorage.setItem("item",JSON.stringify(storitem));
// }

// let t=document.querySelector(".container .form .input");
// let m= document.querySelector(".container .form .add");
// let b=document.querySelector(".container")


// m.onclick=function(){
//   let c= document.createElement("h3");
//   c.textContent=t.value;
//   c.className="taha";
//   let bb=document.createElement("Button");
//   bb.className="tahabb";
//   bb.textContent="Delete";
//   b.appendChild(c);
//   b.appendChild(bb);
//   t.value="";
//   saveItemToLocalStorage(c.textContent, bb.textContent);

// }
// window.addEventListener("DOMContentLoaded",function(){
//   let storitem=JSON.parse(window.localStorage.getItem("item"));
//   if(storitem){
//     storitem.forEach(item => {
//       let c= document.createElement("h3");
//   c.textContent=item.text;
//   c.className="taha";
//   let bb=document.createElement("Button");
//   bb.className="tahabb";
//   bb.textContent=item.buttonText;
//   b.appendChild(c);
//   b.appendChild(bb);
//   t.value="";
      
//     });
//   }

// })






// let t = document.querySelector(".container .form .input");
// let m = document.querySelector(".container .form .add");
// let b = document.querySelector(".container");

// m.onclick = function() {
//   // 1. إنشاء عنصر h3 جديد
//   let c = document.createElement("h3");
//   c.textContent = t.value;
//   c.className = "taha";

//   // 2. إنشاء عنصر button جديد
//   let bb = document.createElement("button");
//   bb.className = "tahabb";
//   bb.textContent = "Delete";

//   // 3. إضافة العناصر إلى العنصر الأب
//   b.appendChild(c);
//   b.appendChild(bb);

//   // 4. مسح محتوى input بعد الإضافة
//   t.value = "";

//   // 5. تخزين النصوص في localStorage
//   saveItemToLocalStorage(c.textContent, bb.textContent);
// }

// // عند تحميل الصفحة، استرجاع العناصر المخزنة من localStorage
// document.addEventListener("DOMContentLoaded", function() {
//   // استرجاع العناصر المخزنة في localStorage
//   let storedItems = JSON.parse(window.localStorage.getItem("items"));

//   if (storedItems) {
//     // إذا كانت هناك عناصر مخزنة، إعادة إضافتها إلى الصفحة
//     storedItems.forEach(item => {
//       let c = document.createElement("h3");
//       c.textContent = item.text;

//       let bb = document.createElement("button");
//       bb.textContent = item.buttonText;
//       bb.className = "tahabb";

//       b.appendChild(c);
//       b.appendChild(bb);

//       // إضافة حدث لحذف العنصر
//       // bb.addEventListener("click", function() {
//       //   c.remove();
//       //   bb.remove();
//       //   removeItemFromLocalStorage(item.text);  // إزالة النص من localStorage
//       // });
//     });
//   }
// });

// // دالة لحفظ العناصر في localStorage
// function saveItemToLocalStorage(text, buttonText) {
//   // استرجاع العناصر المخزنة في localStorage
//   let storedItems = JSON.parse(window.localStorage.getItem("items")) || [];

//   // إضافة النصوص إلى المصفوفة
//   storedItems.push({ text: text, buttonText: buttonText });

//   // تخزين المصفوفة في localStorage
//   window.localStorage.setItem("items", JSON.stringify(storedItems));
// }

// // دالة لإزالة العناصر من localStorage
// function removeItemFromLocalStorage(text) {
//   let storedItems = JSON.parse(window.localStorage.getItem("items")) || [];

//   // إزالة العنصر من المصفوفة
//   storedItems = storedItems.filter(item => item.text !== text);

//   // تخزين المصفوفة المعدلة في localStorage
//   window.localStorage.setItem("items", JSON.stringify(storedItems));
// }


// let myNumbers = [1, 2, 3, 4, 5];

// [a, , , , e]=myNumbers;

// // Write Your Destructuring Assignment Here

// console.log(a * e); // 5
 

// let mySkills = ["HTML", "CSS", "JavaScript", ["PHP", "Python", ["Django", "Laravel"]]];

// // Write Your Destructuring Assignment Here
// [a,b,c,[d,e,[f,g]]]=mySkills;

// console.log(`My Skills: ${a}, ${b}, ${c}, ${d}, ${e}, ${f}, ${g}`);

// My Skills: HTML, CSS, JavaScript, PHP, Python, Django, Laravel



// const member = {
//   age: 30,
//   working: false,
//   country: "Egypt",
//   hobbies: ["Reading", "Swimming", "Programming"],
// };

// // Write Your Destructuring Assignment Here

// const {age: a,working: w, country :c,hobbies:[h1, , h3]}=member;


// console.log(`My Age Is ${a} And Iam ${w ? "" : "Not"} Working`);
// // My Age Is 30 And Iam Not Working

// console.log(`I Live in ${c}`);
// // I Live in Egypt

// console.log(`My Hobbies: ${h1} And ${h3}`);
// // My Hobbies: Reading And Programming



// const game = {
//   title: "YS",
//   developer: "Falcom",
//   releases: {
//     "Oath In Felghana": ["USA", "Japan"],
//     "Ark Of Napishtim": {
//       US: "20 USD",
//       JAP: "10 USD",
//     },
//     Origin: "30 USD",
//   },
// };

// // Write Your Destructuring Assignment/s Here

// const{title :t,developer:d,releases}=game;

// const [o,a]=Object.keys(releases);

// const[[u,j],{US:u_price,JAP:j_price},or]=Object.values(releases);

// console.log(`My Favourite Games Style Is ${t} Style`);
// // My Favourite Games Style Is YS Style

// console.log(`And I Love ${d} Games`);
// // And I Love Falcom Games

// console.log(`My Best Release Is ${o} It Released in ${u} & ${j}`);
// // My Best Release Is Oath In Felghana It Released in USA & Japan

// console.log(`Although I Love ${a}`);
// // Although I Love Ark Of Napishtim

// console.log(`${a} Price in USA Is ${u_price}`);
// // Ark Of Napishtim Price in USA Is 20 USD

// console.log(`${a} Price in Japan Is ${j_price}`);
// // Ark Of Napishtim Price in Japan Is 10 USD

// console.log(`Origin Price Is ${or}`);
// // Origin Price Is 30 USD





// let chosen = 3;

// let myFriends = [
//   { title: "Osama", age: 39, available: true, skills: ["HTML", "CSS"] },
//   { title: "Ahmed", age: 25, available: false, skills: ["Python", "Django"] },
//   { title: "Sayed", age: 33, available: true, skills: ["PHP", "Laravel"] },
// ];

// // Write Your Code Here
// if (chosen === 1) {
//   const [{ title, age, available, skills: [, m] }] = myFriends;
//  let state=available;
//  if(state){
// state="available"
//  }else{
//   state="not available"
//  }
//   console.log(title, age, state, m);
// }



// if(chosen===2){
//   const[,{title,age,available,skills:[,m]}]=myFriends
//    let state=available;
//  if(state){
// state="available"
//  }else{
//   state="not available"
//  }
//   console.log(title, age, state, m);
// }




// if(chosen===3){
//   const[, ,{title,age,available,skills:[,m]}]=myFriends
//    let state=available;
//  if(state){
// state="available"
//  }else{
//   state="not available"
//  }
//   console.log(title, age, state, m);
// }

// // If chosen === 1

// "Osama"
// 39
// "Available"
// "CSS"

// // If chosen === 2

// "Ahmed"
// 25
// "Not Available"
// "Django"

// // If chosen === 3

// "Sayed"
// 33
// "Available"
// "Laravel"



// let arr1 = ["Ahmed", "Sameh", "Sayed"];
// let arr2 = ["Mohamed", "Gamal", "Amir"];
// let arr3 = ["Haytham", "Shady", "Mahmoud"];

// // Play With Arrays To Prepare For Destructuring
// // Write Your Destructuring Assignment Here

// let [,a,b,c]=arr3.concat(arr1);


// console.log(`My Best Friends: ${a}, ${b}, ${c}`);

// // My Best Friends: Shady, Mahmoud, Ahmed





// let setOfNumbers=new Set().add(10);
// setOfNumbers.add(20).add(setOfNumbers.size);

// console.log(setOfNumbers);
// let t=[...setOfNumbers][setOfNumbers.size-1];
// console.log(t)




// let myFriends = ["Osama", "Ahmed", "Sayed", "Sayed", "Mahmoud", "Osama"];

// let t=[...new Set(myFriends)].sort();

// console.log(t);

// Needed Output
// (4) ['Ahmed', 'Mahmoud', 'Osama', 'Sayed']





// let mymap=new Map([
//   ["userName","osama"],
//   ["role","Admin"],
//   ["country", "Egypt"]
// ]);

// console.log(mymap);
// console.log(mymap.size);
// console.log(mymap.has("role"));



// let theNumber = 100020003000;

// let myopset=Number([...new Set([...theNumber.toString()])].join('').replace(/0/g,""));
// console.log(myopset); 

// Needed Output
// 123


// let theName = "Elzero";
// console.log(Array.from(theName))

// Needed Output
// ['E', 'l', 'z', 'e', 'r', 'o']




// let chars = ["A", "B", "C", "D", "E", 10, 15, 6];

// chars.copyWithin(3,0,5);
// console.log(chars)

// Needed Output
// ['A', 'B', 'C', 'A', 'B', 'C', 'D', 'E']


// let chars = ["A", "B", "C", 20, "D", "E", 10, 15, 6];

// chars.copyWithin(3,4,5);
// chars.copyWithin(7,4,6);
// chars.copyWithin(5,1,3);
// chars.copyWithin(4,0,1);
// console.log(chars)

// // Needed Output
// ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D', 'E']



// let chars = ["Z", "Y", "A", "D", "E", 10, 1];
// chars.copyWithin(4,2);
// chars.copyWithin(2,0,2);

// console.log(chars)
// // Needed Output
// ["Z", "Y", "Z", "Y", "A", "D", "E"]




// let chars = ["A", "B", "C", "D", "E", 10, 15, 6];

// chars.copyWithin(0,5);
// console.log(chars);




// let numsOne = [1, 2, 3];
// let numsTwo = [4, 5, 6];

// console.log(numsOne.concat(numsTwo));
// let t =[...numsOne,...numsTwo];
// console.log(t);

// numsOne.push(...numsTwo);
// console.log(numsOne);

// // Needed Output
// [1, 2, 3, 4, 5, 6]
