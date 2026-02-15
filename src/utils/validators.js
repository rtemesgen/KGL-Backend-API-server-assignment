const isAlphaNumeric = /^[a-zA-Z0-9 ]+$/;
const isAlpha = /^[a-zA-Z ]+$/;
const isPhone = /^\+?\d{9,15}$/;
const isNin = /^[A-Z]{2}[0-9]{12}$/;

module.exports = {
  isAlphaNumeric,
  isAlpha,
  isPhone,
  isNin
};
