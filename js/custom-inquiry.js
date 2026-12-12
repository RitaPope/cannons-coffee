const form = document.querySelector("#form");
const form2 = document.querySelector("#form2");
let ordersList = [];
function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObj = Object.fromEntries(data.entries());
  ordersList.push(dataObj);
  console.log(dataObj);
  console.log(ordersList);
  form.reset();

  let name = dataObj.name;
  console.log("name", name);

  let email = dataObj.email;
  console.log("email", email);

  let phone = dataObj.phone;
  console.log("phone", phone);

  let comments = dataObj.comments;
  console.log("comments", comments);

  let flavors = dataObj.flavors;
  console.log("flavors", flavors);

  let answer = dataObj.answer;
  console.log("answer", answer);

  let sentence = `Thank you ${name}! We appreciate your interest in ${answer}. Your favorite coffee flavor is ${flavors} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.`;
  console.log("sentence", sentence);

  const inquiry = document.querySelector(".inquiry");

  let inquiryParagraph = document.createElement("p");
  inquiryParagraph.textContent = sentence;
  console.log("inquiry paragraph", inquiryParagraph);
  inquiry.appendChild(inquiryParagraph);

  form.classList.add("hidden");
  form2.classList.remove("hidden");
}

function onForm2Submit(event) {
  event.preventDefault();
  form2.classList.add("hidden");
  form.classList.remove("hidden");
}

form.addEventListener("submit", onFormSubmit);
form2.addEventListener("submit", onForm2Submit);
