/*
Original command-line version of the project.
1. Uses inquirer to get a URL from the user.
2. Uses qr-image to turn the URL into a PNG QR code.
3. Saves the entered URL to a text file with the native fs module.
Run with: npm run cli
*/
import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([{ message: "Type in your URL: ", name: "URL" }])
  .then((answers) => {
    const url = answers.URL.trim();
    if (!url) {
      console.log("No URL entered.");
      return;
    }

    qr.image(url, { type: "png" }).pipe(fs.createWriteStream("Your_custom_qr.png"));

    fs.writeFile("URL_feedback.txt", url, (err) => {
      if (err) throw err;
      console.log("QR code saved as Your_custom_qr.png and URL saved to URL_feedback.txt");
    });
  })
  .catch((error) => {
    if (error.isTtyError) {
      console.log("Prompt couldn't be rendered in the current environment");
    } else {
      console.log("Something else went wrong:", error.message);
    }
  });
