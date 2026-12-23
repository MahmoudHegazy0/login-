// Sign Up page
var inputname = document.getElementById("name");
var inputemail = document.getElementById("email");
var inputpas = document.getElementById("pas");
var adduserbtn = document.getElementById("adduser");
var textreguared = document.getElementById("requared");
var textsucsess = document.getElementById("sucsess");
var textincoorect = document.getElementById("incoorect");

function loadUsers() {
  try {
    var raw = localStorage.getItem("ProudectStorage");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

var listUser = loadUsers();

function showMsg(el, text) {
  textreguared.style.display = "none";
  textsucsess.style.display = "none";
  textincoorect.style.display = "none";
  if (text) el.textContent = text;
  el.style.display = "flex";
}

adduserbtn.addEventListener("click", function () {
  var namevalue = inputname.value.trim();
  var emailvalue = inputemail.value.trim().toLowerCase();
  var pasvalue = inputpas.value;

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  var passwordRe = /^.{6,}$/;

  if (namevalue === "" || emailvalue === "" || pasvalue === "") {
    showMsg(textreguared, "All Inputs Are Required");
    return;
  }

  if (!emailRe.test(emailvalue) || !passwordRe.test(pasvalue)) {
    showMsg(textincoorect, "Enter a valid email and a password of at least 6 characters");
    return;
  }

  listUser = loadUsers();
  var exists = listUser.some(function (user) {
    return (user.email || "").toLowerCase() === emailvalue;
  });

  if (exists) {
    showMsg(textincoorect, "This email is already registered");
    return;
  }

  listUser.push({
    name: namevalue,
    email: emailvalue,
    password: pasvalue,
  });
  localStorage.setItem("ProudectStorage", JSON.stringify(listUser));
  showMsg(textsucsess, "Sign Up Successful — You can now log in");
  clearForm();
});

function clearForm() {
  inputname.value = "";
  inputemail.value = "";
  inputpas.value = "";
}
