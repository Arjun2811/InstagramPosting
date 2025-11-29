let postsData = [
  {
    id: 1,
    author: "John",
    content: "Hello, Instagram!",
    likes: 10,
    comments: ["Great post!", "Nice photo!"],
    image: "https://files.codingninjas.in/image2-28694.jpg",
  },
  {
    id: 2,
    author: "Jane",
    content: "This is a great post!",
    likes: 15,
    comments: [],
    image: "https://files.codingninjas.in/oip-28704.jpg",
  },
  {
    id: 3,
    author: "Alice",
    content: "Another post",
    likes: 8,
    comments: [],
    image: "https://files.codingninjas.in/th-2-28706.jpg",
  },
  {
    id: 4,
    author: "Bob",
    content: "Check out this photo!",
    likes: 20,
    comments: [],
    image: "https://files.codingninjas.in/image1-28708.jpg",
  },
];
// for the image part
const compressImage = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 500; // Resize to 500px width
      const scaleSize = MAX_WIDTH / img.width;
      canvas.width = MAX_WIDTH;
      canvas.height = img.height * scaleSize;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Convert to JPEG with 70% quality
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
  };
  reader.onerror = error => reject(error);
});

// Function to render the post1 object on the screen.
function renderPosts(postdata) {
  // Get the container where the post will be added.

  let posts = document.getElementById("posts");

  let post = document.createElement("div");
  posts.appendChild(post);
  post.className = "post";

  let commentcontainerele = document.createElement("div");
  let postfooterele = document.createElement("div");
  // Clear any existing content in the posts container.


  // Create a new div element for the post and set its class.


  // Create an h3 element for the author's name and set its text content.
  let authorel = document.createElement("h3");
  authorel.textContent = postdata.author;
  post.appendChild(authorel)

  // Create an img element for the post's image and set its source and alt text.

  let imageel = document.createElement("img");
  imageel.src = postdata.image;
  post.appendChild(imageel);

  imageel.alt = "Post Image"
  // Create a p element for the post's content and set its text content.
  let parael = document.createElement("p");
  parael.textContent = postdata.content;
  post.appendChild(parael);

  // Create a button element for "Like" and set its text content.
  let likebtnel = document.createElement("button");
  likebtnel.className = "like-button";
  likebtnel.textContent = "Like";
  post.appendChild(likebtnel);

  // adding functionality to like button
  likebtnel.addEventListener("click", likefunc);

  async function likefunc() {

    postdata.likes += 1;
    likebtnel.style.backgroundColor = "red";
    postfooterele.textContent = `Likes: ${postdata.likes} Comments:${postdata.comments.length}`
    likebtnel.removeEventListener("click", likefunc);


    // 2. Send to Backend (only if it's a database post)
    // We check if ID is a string because your hardcoded posts have number IDs (1, 2, 3)
    if (typeof postdata.id === "string") {
      try {
        await fetch(
          "http://localhost:5001/insta-backend-123/us-central1/updateLikes",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ postId: postdata.id }),
          }
        );
      } catch (error) {
        console.error("Failed to save like:", error);
      }
    }
  }



  // Create an input element for writing comments and set its type and placeholder.
  let inputel = document.createElement("input");
  inputel.placeholder = "Write a comment...";
  post.appendChild(inputel);

  // Create a button element for "Comment" and set its text content.
  let commentbtnel = document.createElement("button");
  commentbtnel.className = "comment-button";
  commentbtnel.textContent = "Comment";
  post.appendChild(commentbtnel);

  commentbtnel.addEventListener("click", commfunc);

  async function commfunc() {
    if (inputel.value.length > 0) {
      postdata.comments.push(inputel.value);
      let pel = document.createElement("p");
      pel.textContent = inputel.value;
      inputel.value = "";
      postfooterele.textContent = `Likes: ${postdata.likes} Comments:${postdata.comments.length}`

      commentcontainerele.appendChild(pel);
      commentcontainerele.style.display = "block";


      // 2. Send to Backend (only if it's a database post)
      if (typeof postdata.id === "string") {
        try {
          await fetch(
            "http://localhost:5001/insta-backend-123/us-central1/addComment",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                postId: postdata.id,
                comment: pel.textContent,
              }),
            }
          );
        } catch (error) {
          console.error("Failed to save comment:", error);
        }
      }
    }
  }




  // Create a div element for the post footer and set its class and text content.

  // let postfooterele=document.createElement("div"); done on the top
  postfooterele.className = "post-footer";
  postfooterele.textContent = `Likes: ${postdata.likes} Comments:${postdata.comments.length}`
  post.appendChild(postfooterele);


  // Create a div element for the comments container and set its class.
  // Initially, set its display style to 'none' to hide it.

  //  let commentcontainerele=document.createElement("div"); done on the top
  commentcontainerele.className = "comments-container";
  post.appendChild(commentcontainerele);
  commentcontainerele.style.display = "none";

  // For each comment in the comments array, create a p element and append it to the comments container.

  let i = 0;
  while (i < postdata.comments.length) {
    let pel = document.createElement("p")
    pel.textContent = postdata.comments[i];
    commentcontainerele.appendChild(pel);
    i++;
  }



  // Add a click event listener to toggle the visibility of commentsContainer.
  postfooterele.addEventListener("click", commentcontainer);
  function commentcontainer() {
    if (commentcontainerele.style.display === "none") {
      commentcontainerele.style.display = "block";
      return;
    }

    commentcontainerele.style.display = "none";
    return;

  }


  // Append the post element to the posts container.

}
// Adding new posts
const form = document.querySelector("#postForm");
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const captionInput = document.querySelector("#postInput");
  const imgInput = document.querySelector("#imageInput");
  const caption = captionInput.value.trim();
  const file = imgInput.files[0];

  if (!caption || !file) {
    alert("Caption and image are required");
    return;
  }

  // For now, use a local object URL as imageUrl; in production you’d upload to Storage and use its URL.
  const imageUrl = await compressImage(file);

  if (imageUrl.length > 1000000) { // roughly 1MB
    alert("Image is too large! Please choose a smaller image (under 1MB) for this test.");
    return;
  }

  try {
    const resp = await fetch(
      "http://localhost:5001/insta-backend-123/us-central1/createPost",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caption, imageUrl }),
      }
    );

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.error || "Failed to create post");
    }

    const data = await resp.json();
    console.log("Created post", data.id);

    // Render the new post locally
    const obj = {
      id: data.id,
      author: "You",
      content: caption,
      likes: 0,
      comments: [],
      image: imageUrl,
    };
    renderPosts(obj);

    captionInput.value = "";
    imgInput.value = "";
  } catch (e) {
    alert(e.message);
  }
});



// fetch posts from the firestore
async function fetchPosts() {
  try {
    // Replace with your actual project ID if different, but this matches your current setup
    const response = await fetch(
      "http://localhost:5001/insta-backend-123/us-central1/getPosts"
    );
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    const posts = await response.json();

    // Clear existing posts before rendering
    const postsContainer = document.getElementById("posts");
    // postsContainer.innerHTML = "";
    posts.forEach((post) => {
      // Ensure the post object has the structure renderPosts expects
      // If your backend data structure differs slightly, map it here
      const postData = {
        id: post.id,
        author: post.author || "Anonymous", // Default if missing
        content: post.caption, // Map 'caption' from DB to 'content' for frontend
        likes: post.likes || 0,
        comments: post.comments || [],
        image: post.imageUrl, // Map 'imageUrl' from DB to 'image' for frontend
      };
      renderPosts(postData);
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    alert("Could not load posts. Make sure the backend is running!");
  }
}

// Call the renderPosts function to display the initial posts on the screen.
let f = 0;
while (f < postsData.length) {
  renderPosts(postsData[f]);
  f++;
}
fetchPosts();