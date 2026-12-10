document.getElementById("coupon-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const message = document.getElementById("form-message");
  const code = document.getElementById("coupon").value.trim();
  if (!code) {
    message.textContent = "Please enter a code.";
    return;
  }
  message.textContent = "Demo only: “" + code + "” cannot be checked here. Official validation requires the game publisher's authorized redemption API.";
});
