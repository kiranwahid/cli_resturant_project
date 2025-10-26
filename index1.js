import inquirer from "inquirer";
// while loop:
let myLoop = true;
let { timeInSec } = await inquirer.prompt({
    type: "number",
    name: "timeInSec",
    message: "Enter countdown duration in second:"
});
if (timeInSec != 0) {
    console.log(`Starting countdown for ${timeInSec}second... `);
    startCountdownFun(timeInSec);
}
else {
    console.log("Please enter a number greater than 0");
}
function startCountdownFun(timeInSec) {
    // print time in millisecond from 1 jun 1979
    const currentTime = Date.now();
    let userenterTime = timeInSec * 1000;
    let totalTime = currentTime + userenterTime;
    // setInterval
    const timer = setInterval(() => {
        let currentTime = Date.now();
        const remainintime = totalTime - currentTime;
        if (remainintime >= 0) {
            process.stdout.write(`\rTime remaining ${Math.floor(remainintime / 1000)} second`);
        }
        else {
            clearInterval(timer);
            console.log(`Time up!`);
            console.log(`THANK YOU FOR USING THIS APPLICATION...`);
        }
    }, 1000);
}
