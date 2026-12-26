const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\n===== FK FARUK GROUP BOT =====");
  console.log("1. !help");
  console.log("2. !rules");
  console.log("3. !info");
  console.log("4. !admin");
  console.log("5. Exit");

  rl.question("\nCommand লিখুন: ", cmd => {
    switch (cmd.toLowerCase()) {
      case "1":
      case "!help":
        console.log("Commands: !help !rules !info !admin");
        break;

      case "2":
      case "!rules":
        console.log("Group Rules:");
        console.log("1. No spam");
        console.log("2. No bad language");
        console.log("3. No unwanted links");
        break;

      case "3":
      case "!info":
        console.log("Group Name: FK Faruk");
        console.log("Bot Name: FK FARUK BOT");
        break;

      case "4":
      case "!admin":
        console.log("Admin commands are for group admins only.");
        break;

      case "5":
        rl.close();
        return;

      default:
        console.log("Command not found!");
    }

    menu();
  });
}

menu()
