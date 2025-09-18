// 1. Print numbers from 1 to 10. 

// for (let num= 1; num <= 10; num++) {
//   console.log(num);
// }

// 2. Print all even numbers between 1 and 20.

// for (let num = 2; num <= 20; num += 2) {
//   console.log(num);
// }

// 3. Print all odd numbers between 1 and 20.

// for (let num = 1; num <= 20; num += 2) {
//   console.log(num);
// }

// 4. Calculate the sum of numbers from 1 to 50.

// let sum = 0;
// for (let num = 1; num <= 50; num++) {
//   sum += num;
// }
// console.log(sum);

// 5. Print the multiplication table of a given number (e.g., 7) up to 10.

// let num = 7;
// for (let n = 1; n <= 10; n++) {
//   console.log((num * n));
// }

// 6. Print all elements of an array

// let arr = [10, 20, 30, 40, 50];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// 7. Find the largest number in an array using for loop. 

// let arr = [27, 23, 22, 49, 56];
// let largest = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > largest) {
//     largest = arr[i];
//   }
// }
// console.log("The largest number is:", largest);

// 8. Count how many numbers in an array are greater than 10. 
// let arr = [5 , 8, 12 ,34 ,56];
// let count = 0;
// for (let i = 0; i <arr.length;i++){
//   if(arr[i]>10){
//     count++
//   }
// }
// console.log(count);

// 9. Reverse print the elements of an array using for loop.

// let arr=[2,4,6,8,12];
// for (let i = arr.length - 1; i >= 0; i--) {
//   console.log(arr[i]);
// }

// 10. Print all characters in a string. 

// let str ='hello';
// for(let i = 0; i<str.length;i++){
//   console.log(str[i]);
// }

// 11. Count the vowels in a given string using for loop. 
// let str ="edure";
// let count = 0;
// let vowels ="aeiou";
// for( let i=0;i<str.length;i++){
//   let ch = str[i];
//   if(ch==='a'||ch==='e'||ch==='i'||ch==='o'||ch==='u'){
//     count++;
//   }
// }
// console.log(count);

// 12. Print numbers from 10 down to 1 in descending order using for loop.

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// 13. Print all prime numbers between 1 and 100. 

// for (let num = 2; num <= 100; num++) {  
//   let Prime = true;                    
//   for (let i = 2; i < num; i++) {        
//     if (num % i === 0) {                
//       Prime = false;                   
//       break;                  
//     }
//   }
//   if (Prime) {
//     console.log(num);           
//   }
// }

// 14. Print a pattern of stars in a single line increasing from 1 to 5 stars (e.g., "", "", "", etc.) using 
// single loop. 

// let stars ="";
// for (let i=1; i<=5;i++) {
//   stars+="*";
//   console.log(stars);
// }

// 15. Find the factorial of a given number using a for loop.

// let num = 7;
// let factorial = 1;
// for(let i=1; i<=num;i++){
//   factorial *=i;
// }
// console.log(factorial);

// 16. Find and print the first number divisible by 7 between 1 and 100. 

// for(let i=1;i<=100;i++){
//   if (i%7===0){
//     console.log(i);
//     break;
    
//   }
// }

// 17. Print all characters of a string in uppercase using a loop.

// let str = "Hello World";
// for (let i = 0; i < str.length; i++) {
//   console.log(str[i].toUpperCase());
// }

// 18. Print all Fibonacci numbers less than 1000 using a single for loop (without recursion).

// let a = 0; 
// let b = 1;
// for (; a < 1000; ) {         
//   console.log(a);            
//   let next = a + b;          
//   a = b;                     
//   b = next;                  
// }

// 19. Find and print all Armstrong numbers between 100 and 999 using a single for loop.

// for (let i = 100; i <= 999; i++) {
//   let num = i;
//   let sum = 0;
//   let d1 = Math.floor(num / 100);          
//   let d2 = Math.floor((num / 10) % 10);    
//   let d3 = num % 10;                       
//   sum = (d1 ** 3) + (d2 ** 3) + (d3 ** 3);  
//   if (sum === i) {
//     console.log(i); 
//   }
// }

// 20. Generate a pyramid pattern of numbers where each row r has r numbers increasing from 1 
// to r on the same line.

// let row =5;
// for(i=1;i<=row;i++){
//   let line ="";
//   for(j=1;j<=i;j++){
//     line+=j+"";
//   }
//   console.log(line);
// }

// patterns

// let rows = 5;
// for (let i = 1; i <= rows; i++) {
//   let pattern = "";
//   for (let j = 1; j <= i; j++) {
//     pattern += "* ";
//   }
//   console.log(pattern);
// }

// let rows = 5;
// for (let i = 1; i <= rows; i++) {
//   let pattern = " ".repeat(rows - i);
//   for (let j = 1; j <= i; j++) {
//     pattern += "* ";
//   }
//   console.log(pattern);
// }

// for (let i = 1; i >= rows; i--) {
//   let pattern = " ".repeat(rows - i);
//   for (let j = 1; j <= i; j++) {
//     pattern += "* ";
//   }
//   console.log(pattern);
// }


// let age = 16;
// if(age>=18){
//   console.log("eligible to vote");
// }
// else{
//   console.log("not eligible");
  
// }

let marks = 5;
if(marks>=90){
  console.log("excellent");
} else if(marks>=80){
  console.log("very good");
}else if(marks>=70){
  console.log("good");
  
}else if(marks>=60){
  console.log("average");
  
}else{
  console.log("fail");
  
}













  








