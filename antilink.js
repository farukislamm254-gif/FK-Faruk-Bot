const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a message to check: ", msg => {
  const linkPattern = /(https?:\/\/|www\.|chat\.whatsapp\.com\/)/i;

  if (linkPattern.test(msg)) {
    console.log("🚫 LINK DETECTED!");
    console.log("⚠️ FK FARUK GROUP BOT: Link not allowed.");
  } else {
    console.log("✅ No link found. Message is safe.");
  }

  rl.close();
});
