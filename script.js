const password = prompt('enter your password');

if (password.length >= 6) {
  if (password.indexOf(' ') === -1) {console.log('Valid password');} else {console.log('password cannot contain space');}
} else {console.log('too short password. must be greater than 6 character');}