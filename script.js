// const fetchData = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     const succees = true; // Имитация успешного запроса
//     if (succees) {
//       resolve("Данные получены");
//     } else {
//       reject("Ошибка получения");
//     }
//   }, 1000);
// });

// fetchData
//   .then((data) => console.log(data)) // Успех
//   .catch((error) => console.error(error));

//________________________________________________________________________________________

// function fetchUserData(isSuccess) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (isSuccess) {
//         const person = {
//           name: "John",
//           age: 30,
//           id: 1,
//         };
//         resolve(person);
//       } else {
//         reject("Ошибка получения");
//       }
//     }, 1000);
//   });
// }

// fetchUserData(true)
//   .then((user) => console.log(user)) // Должно вывести { name: "John", ... }
//   .catch((error) => console.error(error));

// fetchUserData(false)
//   .then((user) => console.log(user))
//   .catch((error) => console.error(error)); // Должно вывести ошибку

//________________________________________________________________________________________

// function fetchUser(id) {
//   return new Promise((resolve, reject) => {
//     const delay = Math.random() * 2000 + 1000; // 1-3 секунды
//     setTimeout(() => {
//       if (id % 2 === 0) {
//         resolve({ id, name: `User ${id}` });
//       } else {
//         reject(new Error(`User ${id} not found`));
//       }
//     }, delay);
//   });
// }

// function fetchMultipleUsers(userIds) {
//   // Ваш код здесь
// }

// // Проверка
// fetchMultipleUsers([2, 4, 1, 6])
//   .then((users) => console.log(users))
//   // Ожидаемый результат (порядок ID сохранен):
//   // [ {id:2, name:"User 2"}, {id:4, name:"User 4"}, null, {id:6, name:"User 6"} ]
//   .catch((error) => console.error(error));

// console.log(Math.random());

//________________________________________________________________________________________