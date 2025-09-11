function securePassword(passwordsInput) {
  let passwords = passwordsInput;
  let isValidArray = [];

  let upperCasePattern = /[A-Z]/;
  let lowerCasePattern = /[a-z]/;
  let digitPattern = /[1-9]/;
  let notSymbolPattern = /[^A-Za-z0-9]/;
  let repeatedPattern = /[(.)\3+]/;

  for (let i = 0; i < passwords.length; i++) {
    let isValidPassword =
      upperCasePattern.test(passwords[i]) &&
      lowerCasePattern.test(passwords[i]) &&
      digitPattern.test(passwords[i]) &&
      notSymbolPattern.test(passwords[i]) &&
      passwords[i].length > 11 &&
      !repeatedPattern.test(passwords[i]);

    isValidArray.push(isValidPassword);
  }

  return isValidArray;
}

console.log(
  securePassword(["AAbbccdd1122@", "12345678", "ABcd@EFghIJ12", "aaaBBB111!!"])
);
