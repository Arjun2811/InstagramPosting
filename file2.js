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
  
  
    // Function to render the post1 object on the screen.
    function renderPosts(postdata) {
      // Get the container where the post will be added.
     
      let posts=document.getElementById("posts");
     
      let post=document.createElement("div");
      posts.appendChild(post);
      post.className="post";
  
      let commentcontainerele=document.createElement("div");
      let postfooterele=document.createElement("div");
      // Clear any existing content in the posts container.
    
    
      // Create a new div element for the post and set its class.
    
    
      // Create an h3 element for the author's name and set its text content.
      let authorel=document.createElement("h3");
      authorel.textContent=postdata.author;
      post.appendChild(authorel)
     
      // Create an img element for the post's image and set its source and alt text.
      
    let imageel=document.createElement("img");
    imageel.src=postdata.image;
    post.appendChild(imageel);
  
    imageel.alt="Post Image"
      // Create a p element for the post's content and set its text content.
      let parael=document.createElement("p");
      parael.textContent=postdata.content;
      post.appendChild(parael);
    
      // Create a button element for "Like" and set its text content.
      let likebtnel=document.createElement("button");
      likebtnel.className = "like-button";
      likebtnel.textContent="Like";
      post.appendChild(likebtnel);
  
      // adding functionality to like button
      likebtnel.addEventListener("click",likefunc);
  
      function likefunc()
      {
  
          postdata.likes+=1;
          likebtnel.style.backgroundColor="red";
          postfooterele.textContent=`Likes: ${postdata.likes} Comments:${postdata.comments.length}`
          likebtnel.removeEventListener("click",likefunc);
      }
  
    
      // Create an input element for writing comments and set its type and placeholder.
     let inputel=document.createElement("input");
     inputel.placeholder="Write a comment...";
     post.appendChild(inputel);
    
      // Create a button element for "Comment" and set its text content.
      let commentbtnel=document.createElement("button");
      commentbtnel.className = "comment-button";
      commentbtnel.textContent="Comment";
      post.appendChild(commentbtnel);
  
      commentbtnel.addEventListener("click",commfunc);
  
      function commfunc()
      {
  if(inputel.value.length>0)
  {
  postdata.comments.push(inputel.value);
  let pel=document.createElement("p");
  pel.textContent=inputel.value;
  inputel.value="";
  postfooterele.textContent=`Likes: ${postdata.likes} Comments:${postdata.comments.length}`
  
  commentcontainerele.appendChild(pel);
  commentcontainerele.style.display="block";
  }
      }
    
      // Create a div element for the post footer and set its class and text content.
    
      // let postfooterele=document.createElement("div"); done on the top
      postfooterele.className="post-footer";
      postfooterele.textContent=`Likes: ${postdata.likes} Comments:${postdata.comments.length}`
      post.appendChild(postfooterele);
  
    
      // Create a div element for the comments container and set its class.
      // Initially, set its display style to 'none' to hide it.
      
    //  let commentcontainerele=document.createElement("div"); done on the top
     commentcontainerele.className = "comments-container"; 
     post.appendChild(commentcontainerele);
     commentcontainerele.style.display="none";
    
      // For each comment in the comments array, create a p element and append it to the comments container.
      
    let i=0;
    while(i<postdata.comments.length)
    {
      let pel=document.createElement("p")
      pel.textContent=postdata.comments[i];
      commentcontainerele.appendChild(pel);
      i++;
    }
     
      
    
      // Add a click event listener to toggle the visibility of commentsContainer.
      postfooterele.addEventListener("click",commentcontainer);
      function commentcontainer()
      {
          if(commentcontainerele.style.display==="none")
          {
              commentcontainerele.style.display="block";
              return;
          }
         
                  commentcontainerele.style.display="none";
                  return;
              
      }
      
    
      // Append the post element to the posts container.
    }
    
  
    // Adding new posts
  let form=document.querySelector("#postForm");
  form.addEventListener("submit",postfunction);
  
  function postfunction()
  {
    event.preventDefault();
  let captionele=document.querySelector("#postInput");
  let contentcaption=captionele.value;
  
  let imginput=document.querySelector("#imageInput");
  // this is the way of accesing files you cant do it by value in this case
  let img=imginput.files[0];
  let url=URL.createObjectURL(img);
  
  let obj={
    id:5,
    author:"Arjun",
    content: contentcaption,
    likes:0,
    comments:[],
    image:url
  }
  postsData.push(obj);
  renderPosts(obj);
  captionele.value="";
   imginput.value="";
  }
  
  
  
  
  
  
  
  
    // Call the renderPosts function to display the post on the screen.
  
    let i=0;
    while(i<postsData.length)
    {
  
    renderPosts(postsData[i]);
    i++;
  
    }