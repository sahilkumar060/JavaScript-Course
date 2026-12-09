// A JavaScript Promise is an object that acts as a placeholder for the eventual result of an asynchronous operation, such as fetching data from an API or reading a file. Because JavaScript is single-threaded, Promises let slow tasks run in the background without freezing the rest of your application.


const atm = new Promise((resolve, reject) => {

    let atmkhulahai = true;

    setTimeout(() => {
        if (atmkhulahai) {
            resolve("Atm are available for use")
        }
        else {
            reject("Atm are not available")
        }

    }, 3000);

}
);

console.log("Wait we are checking...");
atm.then((message) => {
    console.log("success", message);
}).catch((error) => {
    console.log("Error", error);
}).finally(() => {
    console.log("Request sequence finished.\n");
});