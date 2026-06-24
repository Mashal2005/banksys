// var titel ='abdo',
//     desc ='abdo el gammed',
//     date ='8/9';
// let card =`
//     <div class = 'card' > 
//         <h3> ${titel} </h3>
//         <p> ${desc} </p>
//         <span> ${date} </span>
//     </div>
// `;
// var rep = card.repeat(4)
// document.write(rep);

// -----------------------------------
//Numbers


// console.log(11 + 20 + 80 - 11)
// console.log(13 + -21 + 81 - -13 + 14)
// console.log(81 + 21 + 13 * 21 - 22 * 13 + 12 - 1)

// let d ='-100';
// let e ='20';
// let f =30 ;
// let g = true;
// console.log(-d * +e);
// console.log(-d +(++g * ++e) + ++f);

// console.log(Number.MAX_SAFE_INTEGER);
// console.log(Number.MAX_VALUE);
// console.log(parseInt('100.564'));
// console.log(parseFloat('100.564'));
// console.log(Math.round(100.564));// بيقرب الرقم 
// console.log(Math.ceil(100.564));// بيقرب الرقم للاكبر
// console.log(Math.floor(100.564));// بيقرب الرقم للاقل
// console.log(Math.min(2,5,6,34,55,0)); // بيجيب اقل رقم في اللست
// console.log(Math.pow(2 ,2)); //بيشتغل  شغل الباوار العادي 
// console.log(Math.random()); // بيطلع رقم عشوائي
// console.log(Math.trunc(88.909));// بيشيل الرقم العشري 
//------------------------------------------------------
// number challenge


// let a =100 ;
// let b =2_00.5 ;
// let c =1e2 ;
// let d =2.4 ;

// console.log(Math.min(a,b,c,d));
// console.log(Math.trunc(b/2)*a);
// console.log(Math.round(d));
// console.log(Math.floor(d));
// console.log(Math.trunc(d));
// console.log(d.toFixed(0));
// console.log(Math.trunc(b)/Math.ceil(d));
// console.log((Math.round(Math.trunc(b)/Math.ceil(d) )). toString());

//-----------------------------------------------------
//string

// let name = '  Ahmed  ';
// console.log(name[1]);// بيرجع العنصر علي حب الاندكس
// console.log(name[5]);//بيرجع undefined
// console.log(name .charAt(5)); // بيرجع مساحة فاضية
// console.log(name.length);//بيرجع طول الكلمة 
// console.log(name.toUpperCase())// بيخلي الكلمة كلها upper
// console.log(name.toLowerCase())
// console.log(name.trim())// بيشيل المسفات الي في الاول والاخر 
// console.log(name.indexOf('m',2))// بيحث عن الكلمة و بيرجع index
// console.log(name.lastIndexOf('m'))// نفس الي فوق بس بيبحث من الاخر للاول 
// console.log(name.repeat(5))// بيكرر الكلمة 
// console.log(name.slice(2,7))// بيقطع 
// console.log(name.substring(2,7))// نفس ال sclie تقريبا الفرق انو مش باخد قيم سالب
// console.log(name.substr(2,7))//دا بتدي له البداية و عدد الحروف الي عاوزها
// console.log(name.includes('m',3))// بتدي له القيمة الي بتبحث عنها و نقطة البداية 
// console.log(name.startsWith('A',2)) // بيشوف الكلمة بدائة بل حرف دا ولا لا
// console.log(name.endsWith('d',7)) // بيشوف الكلمة منتهيه بل حرف دا ولا لا وبياخد لينس
//---------------------------------------------------------
// string challenge

//---------------------------------------------------------
//control flow

// let price = 0;
// let discount = false;
// let amount = 30;
// let country = 'Ksa' ;

// if (discount === true){
//     price -= amount ;
// }else if (country==='egypt') {
//     price -= 20 ;
// } else {
//     price -= 10 ;
// }
// console.log(price)

// let name = 'Ahmed';
// let gender = 'male';
// let theAge = 29;

// gender == 'male' ? console.log(true) :console.log(false);
// document.write(`Hello ${gender == 'male' ? 'MR.' :'MS.'}${name}`)
// theAge > 18 
//     ? console.log('20\'s') 
//     : theAge > 29 
//     ? console.log('30\'s') 
//     : theAge > 40 
//     ? console.log('old') 
//     : console.log('young');

// console.log(`the price is ${price||'free'}`)
// console.log(`the price is ${price??'not Available'}`)
//----------------------------------------------------------
// if challenge
// let a = 10;
// Write Previous Condition With Ternary If Syntax

// let st = "Elzero Web School";

// if (String(st.length *2)=== "34") {
//     console.log('Good');
// }

// // W Position May Change
// if (st.toLowerCase()[st.indexOf('W')] === "w") {
//     console.log("Good");
// }

// if ( st.length !== "string") {
//     console.log("Good");
// }

// if (typeof st.length === "number") {
//     console.log("Good");
// }

// if (st.slice(0,6).repeat(2) === "ElzeroElzero") {
//     console.log("Good");
// }
//----------------------------------------------------------
// let day = 3
// switch(day) {
//     case 0:
//         console.log('sun day');
//         break;
//     case 1:
//         console.log('mon day');
//         break;
//     case 3:
//     case 4:
//         console.log('thurse day');
//         break;
//     default:
//         console.log('unknown day')
// }
//---------------------------------------------------------
//Arrays
// let myFriends =['Ahmed', 'Mohamed', 'Mashal', ['Saif', 'Ashrf', 'Mahmoud']]

// console.log(myFriends[3][1]);
// console.log(myFriends);
// myFriends[0]='Gamal';
// console.log(myFriends);
// console.log(Array.isArray(myFriends))
// myFriends[6]='Gamal';
// console.log(myFriends);
// myFriends.length=2
// console.log(myFriends);
// myFriends.unshift('Ahmed2','Osama'); // بيضيف في الاول 
// console.log(myFriends);
// myFriends.shift(); // بيحذف من الاول و بيرجع العنصر
// myFriends.shift();
// console.log(myFriends);
// myFriends.push('Ahmed2','Osama');//بيضيف في الاخر 
// myFriends.pop();// بيحذف من الاخر و بيرجع العنصر
// myFriends.pop();
// console.log(myFriends);
// console.log(myFriends.indexOf('Ahmed'));// بيبحث من الاول للاخر
// console.log(myFriends.lastIndexOf('Ahmed'));// بيبحث من الاخر للاول
// console.log(myFriends.includes('Ahmed'));// بيبحث من الاول للاخر بس بترجع صح و علظ مش اندكس
// console.log(myFriends.sort());
// console.log(myFriends.reverse());
// console.log(myFriends.slice(1,3));
// console.log(myFriends)
// console.log(myFriends.splice(0,2,"MM"));// يبداء منين , يحذف كام عنصر , يضف اي
// console.log(myFriends)
//#------------------------------------------------------------
// let zero = 0;
// let counter = 3;
// let my = ["Ahmed", "Mazero", "Elham", "Osama", "Gamal", "Ameer"];


// console.log(my.slice(zero,++counter).reverse()); // ["Osama", "Elham", "Mazero", "Ahmed"];

// console.log(my.slice(true,--counter).reverse()); // ["Elham", "Mazero"]

// console.log(my[--counter].slice(zero,counter) + my[++zero].slice(counter)); // "Elzero"

// console.log(my[counter + counter + true ].slice(counter + counter) + my[++counter].slice(false,zero)); // "rO"

//#--------------------------------------------------------------?
//Loops
//for loop   

// let products=['mouse',80,'keybord',12,20,77,'pen','pad','om ali']
// let color =['red','green','blue']
// let model=[2021,2022,2023]
// mainloop:for(let i = 0 ; i<products.length ; i++){
//     if(typeof products[i]==='number')
//         continue;
//     console.log(products[i])
    
//     nestedloop:for(let j=0 ;j<color.length;j++){
//         console.log(`- ${color[j]}`)
//         if(color[j]==='green')
//             break mainloop
//     }
//     console.log("-".repeat(20))
// }

// while loop 
// let i =0
// while ( i< 10 ){
//     console.log(i);
//     i++;
//     if(i===3){
//         breack;
//     }

// }
//loop challenge
// let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
// let myEmployees = ["Amgad", "Samah", "Ameer", "Omar", "Othman", "Amany", "Samia", "Anwar"];

// document.write(`<div>We Have X Admins</div>`);
// let admins=[]
// for(let i=0; i<myAdmins.length ; i++){
//     if(myAdmins[i]==='Stop'){
//         break;
//     }
//     admins.push(myAdmins[i]);
// }
// console.log(admins)
// for(let j=0;j<admins.length;j++){
//     document.write(`<h2>the group admin is ${admins[j]}</h2>`)
//     for(let k=0;k<myEmployees.length;k++){
//         if(myEmployees[k][0]===admins[j][0]){
//             document.write(`<p>${myEmployees[k]}</p>`)
//         }
//     }
// }
//---------------------------------------------------------
//function
// let name = function (... a){
//     return a
// }
// let st = "i love foood code too playing much"
// let truest = st.split(' ').filter(function(ele){
//     return ele.length <= 4
// }).join(' ');
// console.log (`${truest}`)

//Reduce
let num=[10,20,30,40,50]
let add = num.reduce(function(acc,current,index,array){
    return acc + current
})
console.log(add)