import inquirer from "inquirer";
console.log(`XXXXXXXXXXXXXXXXXXXXXX WELCOME TO HOTEL PEARL INN XXXXXXXXXXXXXXXXXXXXXX`);
let myLoop = true;
let menu = [];
async function mainfun() {
    while (myLoop) {
        let userInput = await inquirer.prompt([
            {
                type: "list",
                name: "choices",
                message: "What would you like to do",
                choices: ["01. reserved seat", "02. Show booking details", "03. Show menu", "04. order meal",]
            }
        ]);
        if (userInput.choices === "01. reserved seat") {
            reservetion();
        }
        if (userInput.choices === "02. Show menu") {
            showMenu();
        }
        if (userInput.chalk === "03. order meal") {
            orderMeal();
        }
        async function reservetion() {
            const tableBooking = await inquirer.prompt([
                {
                    name: "userName",
                    type: "input",
                    message: "Enter your name:",
                },
                {
                    name: "userEmail",
                    type: "input",
                    message: "Enter your email:",
                },
                {
                    name: "userContact",
                    type: "number",
                    message: "Enter your contact number:",
                },
                {
                    name: "shift",
                    type: "list",
                    message: "What would you like to do:",
                    choices: ["Break fast", "Lunch", " Dinner"]
                },
                {
                    name: "Day",
                    type: "list",
                    message: "Select your booking day:",
                    choices: ["Monday" /* days.monday */, "Tuesday" /* days.tuesday */, "Wednesday" /* days.wednesday */, "Thursday" /* days.thursday */, "Friday" /* days.friday */, "Saturday" /* days.saturday */, "Sunday" /* days.sunday */]
                },
                {
                    name: "timing",
                    type: "list",
                    message: "Select a time:",
                    choices: ["6:00 AM ", " 8:00 AM", "11:00 AM ", " 12:00 AM", "1:00 AM", " 2:00 AM", "3:00 AM ", " 4:00 AM", "7:00 AM ", " 8:00 AM",]
                },
                {
                    name: "booking",
                    type: "list",
                    message: "Select your table from below:",
                    choices: ["Two seats ", "Four seats", "Six seats", "Eight seats", "Ten seats"]
                },
                mainfun()
            ]);
            console.log(tableBooking);
            // const {userName , userEmail , userContact , shift , day , timing , booking} = tableBook;
        }
        function showMenu() {
        }
        function orderMeal() {
        }
    }
}
mainfun();
