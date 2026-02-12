// console.log("Showing all comments");

const loadComment = ()=>{
    const url = "https://jsonplaceholder.typicode.com/comments";
    fetch(url)
    .then(res => res.json())
    .then(data => {
        // console.log(data)
        displayComment(data);
    });
}


/**
 * 
 * "name": "id labore ex et quam laborum",
"email": "Eliseo@gardner.biz",
"body": "laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo necessitatibus dolor quam autem quasi reiciendis et nam sapiente accusantium"
 */
const displayComment = (comments) =>{
    // console.log(comments);
    // 1. get the container and empty it
    const commentContainer = document.getElementById("comment-container");
    commentContainer.innerHTML = "";

    comments.forEach(comment =>{
        // console.log(comment);

        // 2.create an element
        const commentCard = document.createElement("div");
        commentCard.innerHTML = `
            <div class="comment-card">
            <h4>${comment.name}</h4>
            <p class = "email">${comment.email}</p>
            <p>${comment.body}</p>
        </div> `

        // 3. add to the container
        commentContainer.append(commentCard);
    })



}

loadComment();