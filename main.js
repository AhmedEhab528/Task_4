function handleClick() {
  console.log("Button clicked!");
  setTimeout(() => {
    alert("Welcome");
  }, 2000);
  setInterval(() => {
    console.log("Hello");
  }, 1000);
  if (document.body.style.backgroundColor === "lightblue") {
    document.body.style.backgroundColor = "white";
  } else {
    document.body.style.backgroundColor = "lightblue";
  }
}
