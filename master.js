const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let members = fs.existsSync("members.json")
  ? JSON.parse(fs.readFileSync("members.json", "utf8"))
  : ["FK Faruk", "Member 1", "Member 2"];

function ask(q) {
  return new Promise(resolve => rl.question(q, resolve));
}

function saveMembers() {
  fs.writeFileSync("members.json", JSON.stringify(members, null, 2));
}

async function menu() {
  console.log("\n===== FK FARUK MASTER BOT =====");
  console.log("1. View Members");
  console.log("2. Add Member");
  console.log("3. Remove Member");
  console.log("4. Welcome Message");
  console.log("5. Anti-Link Checker");
  console.log("6. Anti-Spam Checker");
  console.log("7. Group Rules");
  console.log("8. Saved Messages");
  console.log("9. WhatsApp Chat Backup");
  console.log("10. Exit");

  let c = await ask("\nChoose Option: ");

  if (c === "1") {
    console.log(members.join("\n"));
  } else if (c === "2") {
    let n = await ask("Member Name: ");
    if (n.trim()) {
      members.push(n.trim());
      saveMembers();
      console.log("Member added!");
    }
  } else if (c === "3") {
    let n = await ask("Member Name: ");
    members = members.filter(x => x !== n.trim());
    saveMembers();
    console.log("Member list updated!");
  } else if (c === "4") {
    let n = await ask("New Member Name: ");
    console.log("Welcome " + n + "! FK Faruk Group-e tomake shagotom!");
  } else if (c === "5") {
    let m = await ask("Enter Message: ");
    console.log(/https?:\/\/|www\.|chat\.whatsapp\.com/i.test(m)
      ? "LINK DETECTED!"
      : "No link found.");
  } else if (c === "6") {
    let m = await ask("Enter Message: ");
    let words = m.trim().split(/\s+/);
    console.log(words.length >= 5 && new Set(words).size <= 2
      ? "SPAM DETECTED!"
      : "No obvious spam.");
  } else if (c === "7") {
    console.log("1. No Spam\n2. No Bad Language\n3. No Unwanted Links\n4. Respect Everyone");
  } else if (c === "8") {
    let m = await ask("Write Message to Save: ");
    fs.appendFileSync("saved-messages.txt", m + "\n");
    console.log("Message Saved!");
  } else if (c === "9") {
    let p = "backup/WhatsApp-Chat/WhatsApp Chat with FK Faruk.txt";
    if (fs.existsSync(p)) {
      console.log(fs.readFileSync(p, "utf8").slice(0, 2000));
    } else {
      console.log("Chat backup not found!");
    }
  } else if (c === "10") {
    rl.close();
    return;
  } else {
    console.log("Wrong Option!");
  }

  menu();
}

menu();
