
console.log("---- Task 1: Order System ----");

console.log("Order placed");

setTimeout(() => {
  console.log("Preparing food");
}, 2000);

setTimeout(() => {
  console.log("Food ready");
}, 4000);

setTimeout(() => {
  console.log("Delivered");
}, 5000);



console.log("---- Task 2: Digital Clock ----");

let count = 0;

let clock = setInterval(() => {
  let time = new Date().toLocaleTimeString();
  console.log(time);

  count++;

  if(count === 10){
    clearInterval(clock);
    console.log("Clock stopped");
  }
}, 1000);



console.log("---- Task 3: Callback Hell ----");

function loginUser(callback){
  setTimeout(() => {
    console.log("User Logged In");
    callback();
  }, 1000);
}

function getUserData(callback){
  setTimeout(() => {
    console.log("User Data Fetched");
    callback();
  }, 1000);
}

function getUserPosts(){
  setTimeout(() => {
    console.log("User Posts Fetched");
  }, 1000);
}


loginUser(() => {
  getUserData(() => {
    getUserPosts();
  });
});



console.log("---- Task 4: Promise ----");

function getProducts(){
  return new Promise((resolve, reject) => {

    let success = true; 

    setTimeout(() => {
      if(success){
        resolve([
          {id:1, name:"Laptop"},
          {id:2, name:"Mobile"}
        ]);
      } else {
        reject("API Failed");
      }
    }, 2000);

  });
}


getProducts()
.then((data) => {
  console.log("Products:", data);
})
.catch((err) => {
  console.log("Error:", err);
})
.finally(() => {
  console.log("Request Completed");
});