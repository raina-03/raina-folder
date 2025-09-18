// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let pattern = "";
//   for (let j = 1; j <= n; j++) {
//     if (i === 1 || i === n || j === 1 || j === n) {
//       pattern += "* ";
//     } else {
//       pattern += "  ";
//     }
//   }
//   console.log(pattern);
// }

let n = 4;
let count = 1;
for (let i=1; i<=n;i++){
    let pattern = "";
    for (let j=1;j<=i;j++){
        pattern += count++ + "";
    }
    console.log(pattern);
    
}

