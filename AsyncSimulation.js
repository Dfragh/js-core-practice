function fakeApi() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data received"), 1000);
  }, reject => {
    setTimeout(() => reject("Error occurred"), 1000);
  });
}

console.log("Fetching data...");
await fakeApi()
  .then(response => console.log(response))
  .catch(error => console.error(error));