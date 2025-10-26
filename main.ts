// import inquirer from "inquirer";
// import chalk from "chalk";
// import { time } from "console";
// import { resolve } from "path";



// console.log(`XXXXXXXXXXXXXXXXXXXXXX WELCOME TO HOTEL PEARL INN XXXXXXXXXXXXXXXXXXXXXX`);

// interface Imenuitems {
//   name : string,
//   price : number,
// }

// let myLoop : boolean = true

// let menuItems :Imenuitems[] = [
//   { name :"Chicken Tikka", price : 1100},
//   { name :"Chicken Fajita" , price : 1100},
//   { name :"Afghani Tikka", price : 1100},
//   { name : "Zinger Burger" , price : 200},
//   { name : "Chicken Burger" , price : 200},
//   { name : "Beef Burger" , price : 200},
//   { name : "Club Sandwich" , price : 200},
//   { name : "Zinger Roll" , price : 150},
//   { name : "Chicken Pasta" , price : 350},
//   { name : "Chicken Lasagane" , price : 200},


// ]
// let menu  = [];

// const enum days {
// monday = "Monday",
// tuesday = "Tuesday",
// wednesday = "Wednesday",
// thursday = "Thursday",
// friday = "Friday",
// saturday = "Saturday",
// sunday = "Sunday"
// }



// async function mainfun() {
    
       
//         let userInput = await inquirer.prompt({
//             type : "list",
//             name : "choices",
//             message : "What would you like to do",
//             choices : ["01. reserved seat", "02. Show booking details", "03. Show menu" , "04. order meal",] 
//         });

        
//     if (userInput.choices === "01. reserved seat") {
//         reservetion()
//         }
        
//         // if (userInput.choices === "02. Show booking details" ) {
//         //   showBookinDetals()
//         //   }
//         // if (userInput.choices === "03. Show menu" ) {
//         //   showMenu()
//         // }
//         if (userInput.chalk === "04. order meal") {
//         // orderMeal()
//         }
    

//     // mainfun();

//     async function reservetion() {
//         const tableBooking = await inquirer.prompt([
//           {
//             name : "userName",
//             type : "input",
//             message : "\n Enter your name:",
//           },
        
//           {
//             name : "userEmail",
//             type : "input",
//             message : "\n Enter your email:",
//           },
          
//           {
//             name : "userContact",
//             type : "number",
//             message : "Enter your contact number:",
//           },
          
//           // {
//           //   name : "shift",
//           //   type : "list",
//           //   message : "What would you like to do:",
//           //   choices : ["Break fast" , "Lunch" ," Dinner"]
//           // },
          
//           {
//             name : "Day",
//             type : "list",
//             message : "Select your booking day:",
//             choices : [days.monday , days.tuesday , days.wednesday , days.thursday , days.friday , days.saturday , days.sunday]
//           },
          
//           {
//             name : "timing",
//             type : "list",
//             message : "Select a time:",
//             choices : ["6:00 AM ", " 8:00 AM","11:00 AM "," 12:00 AM", "1:00 AM" ," 2:00 AM","3:00 AM " , " 4:00 AM","7:00 AM " , " 8:00 AM",] 
//           },
//           {
//             name : "booking",
//             type : "list",
//             message : "Select your table from below:",
//             choices : ["Two seats " , "Four seats" , "Six seats" ,"Eight seats" ,"Ten seats" ] 
//           },
//       ]);
          
//         const {userName,userEmail , userContact , shift , Day, timing , booking} = tableBooking;
// console.log(` Name: ${userName} Email: ${userEmail} Contact No : ${userContact} Booking For : ${shift} Booking Day : ${Day} Booking Timint : ${timing} Booking Seats : ${booking}`);
          
//         // ]);
//         // const {userName,userEmail , userContact , shift , Day, timing , booking} = tableBooking
//  function showBookinDetals() {
// //   console.log( ` \n \t xxxxxxxxxxx BOOKING FORM xxxxxxxxxxxxx`);
// //   const delay = (time : number) => new Promise((resolve) => setTimeout(resolve , time))
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Name: ${userName} `));
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Email: ${userEmail} `));
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Contact No: ${userContact} `));
// //   await delay(1000);
// //   // console.log(chalk.underline.italic(`\n \t Bookin For: ${shift} `));
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Booking Day: ${Day} `));
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Booking Timing: ${timing} `));
// //   await delay(1000);
// //   console.log(chalk.underline.italic(`\n \t Booking Seat: ${booking} `));
// // }

// // console.log(` Name: ${userName} Email: ${userEmail} Contact No : ${userContact} Booking For : ${shift} Booking Day : ${Day} Booking Timint : ${timing} Booking Seats : ${booking}`);

//         mainfun()

//         // console.log(tableBooking);
    
//         // const {userName , userEmail , userContact , shift , day , timing , booking} = tableBook;
//         }
//         showBookinDetals()

// // function showBookinDetals(tableBooking:any ){
// //   console.log(`\n \t xxxxxxxxxxxxxxxxxxxxxx BOOKING FORM XXXXXXXXXXXXXXXXXXXXXXXX`);
// //   console.log(`Your Name: ${tableBooking.name} Your Email: ${tableBooking.email}`);
  
// // }

        
//         async function showMenu(items: Imenuitems[]) {
//           const delay = (time : number) => new Promise((resolve) => setTimeout(resolve , time))
//            await delay (0);
//             //  menuItems.forEach((items) =>{ console.log(items)

//             for (let i = 0; i < items.length; i++) {
//               console.log(items[i]);
//               resolve()
              
//             }
//               mainfun()
//             // })
//         }
//         showMenu(menuItems)
//         function orderMeal() {
        
//         }
//       }
//     }
// mainfun()