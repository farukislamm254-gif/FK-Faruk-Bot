const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const chatFile = "messages/WhatsApp Chat with FK Faruk.txt";

function menu() {
  console.log("\n===== FK FARUK BOT =====");
  console.log("1. Save Message");
  console.log("2. View Saved Messages");
  console.log("3. Read WhatsApp Chat");
  console.log("4. Exit");

  rl.question("Choose: ", answer => {
    if (answer === "1") {
      rl.question("Write message: ", msg => {
        fs.appendFileSync("messages/saved.txt", msg + "\n");
        console.log("Message Saved!");
        menu();
      });
    } else if (answer === "2") {
      if (fs.existsSync("messages/saved.txt")) {
        console.log(fs.readFileSync("messages/saved.txt", "utf8"));
      } else {
        console.log("No saved messages.");
      }
      menu();
    } else if (answer === "3") {
      if (fs.existsSync(chatFile)) {
        console.log(fs.readFileSync(chatFile, "utf8"));
      } else {
        console.log("WhatsApp chat file not found.");
      }
      menu();
    } else if (answer === "4") {
      rl.close();
    } else {
      console.log("Wrong choice!");
      menu();
    }
  });
}

menu();y

