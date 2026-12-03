// selector
const clockEl = document.getElementById("time");

// add time into element
clockEl.innerText = new Date().toDateString();

async function loadUser() {
  const randomNum = Math.ceil(Math.random() * 10);
  const userRes = await fetch(
    `https://jsonplaceholder.typicode.com/users/${randomNum}`,
  );
  const userData = await userRes.json();
  console.log(userData);
}

loadUser();