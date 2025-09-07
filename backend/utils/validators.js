// utils/validators.js

// Validate Name: Min 20 chars, Max 60 chars
function validateName(name) {
  return typeof name === "string" && name.length >= 20 && name.length <= 60;
}

// Validate Address: Max 400 chars
function validateAddress(address) {
  return typeof address === "string" && address.length <= 400;
}

// Validate Password: 8-16 chars, at least 1 uppercase + 1 special char
function validatePassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16})/;
  return regex.test(password);
}

// Validate Email: Standard email regex
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Validate Rating: Integer between 1 and 5
function validateRating(rating) {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5;
}

module.exports = {
  validateName,
  validateAddress,
  validatePassword,
  validateEmail,
  validateRating,
};
