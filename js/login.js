var inputemaillog = document.getElementById("logemail");
var inputpaslog = document.getElementById("logpas");
var btnlog = document.getElementById("btnlog");
var incoorect = document.getElementById("incoorect");

btnlog.addEventListener("click", function () {
  var emailvalue = inputemaillog.value.trim().toLowerCase();
  var pasvalue = inputpaslog.value;

  var storedData = localStorage.getItem("ProudectStorage");
  if (!storedData) {
    incoorect.style.display = "flex";
    return;
  }

  var dataArray = [];
  try {
    dataArray = JSON.parse(storedData) || [];
  } catch (e) {
    incoorect.style.display = "flex";
    return;
  }

  var foundIndex = -1;
  for (var index = 0; index < dataArray.length; index++) {
    if (
      (dataArray[index].email || "").toLowerCase() === emailvalue &&
      dataArray[index].password === pasvalue
    ) {
      foundIndex = index;
      break;
    }
  }

  if (foundIndex !== -1) {
    incoorect.style.display = "none";
    localStorage.setItem("indexuser", String(foundIndex));
    window.location.href = "page.html";
  } else {
    incoorect.style.display = "flex";
  }
});
