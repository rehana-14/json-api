// console.log("showing all users");

const loadUser = ()=>{
    const url = "https://jsonplaceholder.typicode.com/users";
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        displayUser(data);
    });
}

/** 
}
 */

// 1. get the container and empty it
const userContainer = document.getElementById("user-container");
userContainer.innerHTML = "";
const displayUser = (users) =>{

    // 2. create an element
    users.forEach(user =>{
        // console.log(user);
        const userCard = document.createElement("div");
        userCard.innerHTML = `
            <div class="user-card">
            <h3>${user.name}</h3>
            <h4>${user.username}</h4>
            <p>${user.email}</p>
            <p>${user.address.street}</p>
        </div>
        `

    // 3. add to the container
    userContainer.append(userCard);
    })
}

loadUser();