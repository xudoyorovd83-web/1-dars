// //1-masala
// let a = new Promise((resolve) =>{
//   setTimeout(() =>{
//     resolve("1-promise bajarildi")
//   }, 1000)
// })

// let b = new Promise((resolve) =>{
//   setTimeout(() =>{
//     resolve("2-promise bajarildi")
//   }, 5000)
// })

// let d = new Promise((resolve) =>{
//   setTimeout(() =>{
//     resolve("3-promise bajarildi")
//   }, 500)
// });

// Promise.race([a,b,d])
//   .then(result => {
//     console.log(result)
//   })
//   .catch(error => {
//     console.log(error)
//   });

//2-masala
// class Animal {
//   constructor(name) {
//     if (new.target === Animal) {
//       throw new Error("");
//     }
//     this.name = name
//   }

//   makeSound() {
//     throw new Error("");
//   }
// }
// class it extends Animal {
//   makeSound() {
//     return "Vov "
//   }
// }
// class mushuk extends Animal {
//   makeSound() {
//     return "Miyov"
//   }
// }
// class sigir extends Animal {
//   makeSound() {
//     return "Muu"
//   }
// }
// let dog = new it("rex")
// let cat = new mushuk("miki")
// let cow = new sigir("gertruda")

// console.log(dog.name, dog.makeSound());

//3-masala
// class Utils {
//   static a(a, b) {
//     return a + b
//   }
//   static b(num){
//     return num % 2 === 0
//   }
//   static c(str) {
//     return str.split("").reverse().join("")
//   }
// }
// console.log(Utils.c("salom"));

//4-masala
// class User{
//   #num
//   constructor(num) {
//     this.setNum(num)
//   }
//   setNum(num) {
//     if (num > 0 && num <= 120) {
//       this.#num = num
//     } else {
//       console.log("notogri")
//     }
//   }
//   getNum() {
//     return this.#num
//   }
// }

// let user = new User(25)

// console.log(user.getNum());

// user.setNum(30)
// console.log(user.getNum());
