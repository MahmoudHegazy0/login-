var storedData = localStorage.getItem("ProudectStorage");
var indexuser = localStorage.getItem("indexuser");
var logout = document.getElementById("logout");
var content = document.getElementById("contant");

try {
  var dataArray = storedData ? JSON.parse(storedData) : [];
  var idx = Number(indexuser);
  if (
    indexuser === null ||
    Number.isNaN(idx) ||
    !dataArray[idx] ||
    !dataArray[idx].name
  ) {
    window.location.href = "index.html";
  } else {
    content.textContent = "Welcome " + dataArray[idx].name;
  }
} catch (e) {
  window.location.href = "index.html";
}

logout.addEventListener("click", function () {
  localStorage.removeItem("indexuser");
  window.location.href = "index.html";
});
