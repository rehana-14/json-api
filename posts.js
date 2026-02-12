const loadPost = ()=>{
    const url = "https://jsonplaceholder.typicode.com/posts"
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        displayPost(data);
    })
}
// 
// {userId: 10, id: 96, title: 'quaerat velit veniam amet cupiditate aut numquam ut sequi', body: 'in non odio excepturi sint eum\nlabore voluptates v…aque rerum\nveniam non exercitationem delectus aut'}
// body
// : 
// "in non odio excepturi sint eum\nlabore voluptates vitae quia qui et\ninventore itaque rerum\nveniam non exercitationem delectus aut"
// id
// : 
// 96
// title
// : 
// "quaerat velit veniam amet cupiditate aut numquam ut sequi"
// userId
// : 
// 10

const displayPost = (posts)=>{

    // 1. get the container and empty it
    const postContainer = document.getElementById("post-container");
    postContainer.innerHTML = "";
    posts.forEach(post=>{
        // console.log(post);
        // 2. create a element
        const postCard = document.createElement("div");
        postCard.innerHTML = `
             <div class="post-card">
            <h1>${post.title}</h1>
            <p>${post.body}</p>
        </div>`

        // 3. add to the container
        postContainer.appendChild(postCard);
    })
}

loadPost();

