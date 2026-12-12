const form3 = document.querySelector("#form3");
const form4 = document.querySelector("#form4");
let ordersList = [];
function onForm3Submit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObj = Object.fromEntries(data.entries());
  ordersList.push(dataObj);
  console.log(dataObj);
  console.log(ordersList);
  form3.reset();

  let name = dataObj.name;
  console.log("name", name);

  let email = dataObj.email;
  console.log("email", email);

  let password = dataObj.password;
  console.log("password", password);

  let sentence2 = `Welcome, ${name}! You are logged in!"`;

  const login = document.querySelector(".login");

  let loginParagraph = document.createElement("p");
  loginParagraph.textContent = sentence2;
  console.log("login paragraph", loginParagraph);
  login.appendChild(loginParagraph);

  console.log("login sentence", sentence2);
  form3.classList.add("hidden");
  form4.classList.remove("hidden");
}

function onForm4Submit(event) {
  event.preventDefault();
  form4.classList.add("hidden");
  form3.classList.remove("hidden");
}

form3.addEventListener("submit", onForm3Submit);
form4.addEventListener("submit", onForm4Submit);
