let PswdDisplay = document.getElementById("display");
let PswLength = document.getElementById("Number");
let PswdLengthValue = document.getElementById("LengthValue");
let PswdToUpper = document.getElementById("PswdUpper");
let PswdToLower = document.getElementById("PswdLower");
let IncludeNumbers = document.getElementById("PswdNumbers")
let IncludeSymbols = document.getElementById("PswdSymbols");

const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

 PswLength.addEventListener("input", ()=>{
        PswdLengthValue.textContent = PswLength.value;
    });

function pswdGenerate()
{
  const PswdSize = Number(PswLength.value);
  const includeUppercase = PswdToUpper.checked;
  const includeLowercase = PswdToLower.checked;
  const includeNumbers = IncludeNumbers.checked;
  const includeSymbols = IncludeSymbols.checked;

  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
    alert("Please select at least one char type.");
    return;
  }

   const newPassword = createRandomPassword( PswdSize, includeUppercase, includeLowercase, includeNumbers, includeSymbols);

  PswdDisplay.value = newPassword;
  updateStrengthMeter(newPassword);

}

 function createRandomPassword( PswdSize, includeUppercase, includeLowercase, includeNumbers, includeSymbols)
 {
     let allowedChars = "";
    let password = "";

    if (includeUppercase === true) {
        allowedChars = allowedChars + uppercaseLetters;
    }

    if (includeLowercase === true) {
        allowedChars = allowedChars + lowercaseLetters;
    }

    if (includeNumbers === true) {
        allowedChars = allowedChars + numberCharacters;
    }

    if (includeSymbols === true) {
        allowedChars = allowedChars + symbolCharacters;
    }

    for (let i = 0; i < PswdSize; i++) {
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        password = password + allowedChars[randomIndex];
    }
    return password;
 }  

 function updateStrengthMeter(password) {
    let strengthBar = document.getElementById("StrengthPercentage");
    let strength = 0;

    if (password.length >= 8) {
        strength += 25;
    }

    if (PswdToUpper.checked) {
        strength += 25;
    }

    if (PswdToLower.checked) {
        strength += 25;
    }

    if (IncludeNumbers.checked || IncludeSymbols.checked) {
        strength += 25;
    }

    strengthBar.style.width = strength + "%";

    if (strength <= 25) {
        strengthBar.style.backgroundColor = "red";
    } else if (strength <= 50) {
        strengthBar.style.backgroundColor = "orange";
    } else if (strength <= 75) {
        strengthBar.style.backgroundColor = "yellow";
    } else {
        strengthBar.style.backgroundColor = "green";
    }
}
