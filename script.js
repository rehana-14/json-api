// // console.log("Hello JS");

// const person = {
//     name: "Rehana",
//     fruit: "Mango",
//     dish: "Fuchka",
//     friends: ["rehu", "israt", "sourov"],
//     money: 20000,
//     isRich: false
// };

// console.log(person, typeof person);

// // json.stringify--> convert js object to json string
// const personJSON = JSON.stringify(person);
// console.log(personJSON, typeof personJSON);

// // json.parse()--> convert json data to js object
// const personParse = JSON.parse(personJSON);
// console.log(personParse, typeof personParse);





const loadData = () => {
fetch('https://jsonplaceholder.typicode.com/todos/1')    // promise of response
.then((res) => res.json())       // promise of json data   
.then((data)=> console.log(data));
}

// const loadPost = () =>{
//     const url = "https://jsonplaceholder.typicode.com/posts"
//     fetch(url)
//     .then((res)=> res.json())
//     .then((data)=> {
//         console.log(data);
//         displayPost(data);
//     });
// }

// const displayPost = (posts) =>{
//     posts.forEach(post =>{
//         console.log(post)
//     })
// }