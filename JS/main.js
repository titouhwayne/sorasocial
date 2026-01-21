const BASEURL="https://tarmeezacademy.com/api/v1"
let postss=document.getElementById('posts');

if (postss) {
  getposts(true,1);
  
  
}

// PROFILE
if (document.getElementById('user-post')) {
  getUser();
  getUserPosts();
  SetupUi()
}

// POST DETAILS

let CurrentPage=1;
let lastPage=1;
getposts(true,1)

if (postss) {
  postss.innerHTML = "";
  getposts(true, 1);
}
//infite scroll--------------------------------------------
window.addEventListener('scroll',function(){
  
  const endOfPage=window.innerHeight+window.pageYOffset >=document.body.offsetHeight
  if(endOfPage && CurrentPage < lastPage){
    CurrentPage+=1
    getposts(reload=false,CurrentPage)
    
  }
})
//infite scroll//------------------------------------------
const urlParms=new URLSearchParams(window.location.search);
const id_post=urlParms.get('PostId')
console.log(id_post)
SetupUi();




//get posts

function getposts(reload=true,page=1){
  toggleLoader(true)
    axios.get(BASEURL+`/posts?limit=15&page=${page}`)
  .then(function (response) {
    toggleLoader(false)
    // handle success
    const posts=response.data.data;
    console.log(response.data.data);
    lastPage=response.data.meta.last_page
    
     if (reload==true){
     postss.innerHTML=""
  }
    
    for (let post of posts){
      let user=getCurrentUser()
      let isMyPost= user != null && post.author.id==user.id;
      let updateBtn=``
      if(isMyPost){
        updateBtn=`
                                  
                                  
                                  <button class="btn btn-outline-secondary" onclick="editPostClicked(${post.id})">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-repeat" viewBox="0 0 16 16">
                                        <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9"/>
                                        <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"/>
                                    </svg>
                                  </button>

                                  <button class="btn btn-outline-danger" onclick="deltePostClicked(${post.id})">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-x-square" viewBox="0 0 16 16">
                                      <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
                                      <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                                    </svg>
                                  
                                  </button>
                                  `
      }
      
       let content=`
       <div class="card shadow-sm my-3">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <div onclick="UserClicked(${post.author.id})" style="cursor:pointer;">
                                <img class="rounded-circle border border-2" src="${post.author.profile_image}" alt="" width="40px" height="40px">
                                <span style="margin:auto 0px"><b>${post.author.username}</b></span>
                            </div>
                             
                            <div style="cursor:pointer;color:black">
                                  ${updateBtn}
                             </div>
                        </div>
                        <div class="card-body" onclick="PostClicked(${post.id})" style="cursor:pointer;">
                            <img class="w-100" src="${post.image}" alt="">
                            <h6 class="mt-1" style="color: rgb(173, 173, 173);">${post.created_at}</h6>
                            <h5>${post.title ?? "NO TITLE"}</h5>
                            <p>${post.body}</p>
                            <hr>

                            <div class="d-flex align-items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat" viewBox="0 0 16 16">
                                  <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                                </svg>
                                <span style="margin:auto 5px">(${post.comments_count}) Comments
                                    <span id='posts-tags-${post.id}'>
                                        
                                    </span>
                                </span>
                                
                            </div>
                            
                        </div>
                    </div>
       
       `
       postss.innerHTML+=content;
       const currpostid=`posts-tags-${post.id}`
       document.getElementById(currpostid).innerHTML=''
       for(let tag of post.tags){
        let tagsContent=`
        <button class="btn btn-secondary rounded btn-sm">${tag.name}</button>
        `
        document.getElementById(currpostid).innerHTML+=tagsContent;
       }
    }
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
}



//get post
function getpost(){
  
  
    axios.get(BASEURL+`/posts/${id_post}`)
  .then(function (response) {
    
    // handle success
   const post=response.data.data
   const comments=post.comments
   const author=post.author
   document.getElementById('username-post').innerHTML=author.username;
   const CurrUser=getCurrentUser()
   console.log(CurrUser.username)
   let commentsCont=`

   
   `
   for (let comment of comments){
    commentsCont+=`
      <div class="p-4" style="background-color: rgb(243, 243, 243);">
                                <div>
                                    <img src="${comment.author.profile_image}" alt="" class="rounded-circle border border-2" width="40px" height="40px">
                                    <b>${comment.author.username}</b>
                                </div>
                                <div class="mt-4">
                                    <h5 style="color: rgb(58, 58, 58);">${comment.body}</h5>
                                </div>
                            </div>
                            <hr>
    `

   }
   const content=`
   
                    <div class="card shadow-sm my-0 mb-5">
                        <div class="card-header d-flex justify-content-between align-items-center">
                             <div>
                                  <img class="rounded-circle border border-2" src="${author.profile_image}" alt="" width="40px" height="40px">
                                  <span style="margin:auto 0px"><b>${author.username}</b></span>
                             </div>

                              
                            
                        </div>
                        <div class="card-body">
                            <img class="w-100" src="${post.image}" alt="">
                            <h6 class="mt-1" style="color: rgb(173, 173, 173);">${post.created_at}</h6>
                            <h5>${post.title ?? "NO TITLE"}</h5>
                            <p>${post.body}</p>
                            <hr>

                            <div class="d-flex align-items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat" viewBox="0 0 16 16">
                                  <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                                </svg>
                                <span style="margin:auto 5px">(${post.comments_count}) Comments
                                    <span id="tags">
                                        
                                    </span>
                                </span>
                                
                            </div>
                            
                        </div>

                        <div id="comments">
                             ${commentsCont}
                        </div>
                        <div id="add-comment" class="d-flex justify-content-center">
                            <div class="input-group mb-3 d-flex justify-content-center" style="width: 950px;">
                                <input id="comment-inp" type="text" class="form-control" placeholder="Comment as ${CurrUser.username}..." aria-label="Recipient’s username" aria-describedby="btn-add-comment">
                                <button class="btn btn-success" type="button" id="btn-add-comment" onclick='addComment()'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-send" viewBox="0 0 16 16">
                                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                
   `
   for (let tag of post.tags){
      let tagsContent=`
        <button class="btn btn-secondary rounded btn-sm">${tag.name}</button>
        `
        document.getElementById(currpostid).innerHTML+=tagsContent;
    
   }
   
   document.getElementById('post').innerHTML=content
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
}
getpost()
//loginUser
function LoginUser(){
  const username=document.getElementById('username-inp').value;
  const password=document.getElementById('password-inp').value;
  const params={
    "username":username,
    "password":password

  }
  console.log(username,password)
  
  axios.post(BASEURL+"/login",params)
  .then(function (response) {
    // handle success
    
    localStorage.setItem('TOKEN',response.data.token);
    localStorage.setItem('USER',JSON.stringify(response.data.user));
    const modalEl = document.getElementById('loginmodal');
    bootstrap.Modal.getInstance(modalEl).hide();
    //showloggednot()
    
    SetupUi()
    getposts(true,1)
    showNot("Logged in successfully","success")
    console.log(response.data)
    
  })
  .catch(function (error) {
    // handle error
    const message=error.response.data.message;
    showNot(message,"danger")
    console.log(error.response.data.message);
  })
}
function RegisterUser(){
  const name=document.getElementById('register-name-inp').value;
  const username=document.getElementById('register-username-inp').value;
  const password=document.getElementById('register-password-inp').value;
  const image=document.getElementById('register-image-inp').files[0];
  let formData=new FormData();
  formData.append("username",username);
  formData.append("password",password);
  formData.append("name",name);
  formData.append("image",image);
  const headers={
    
    "Content-Type":"multipart/form-data"

  }
  console.log(name,username,password)
  axios.post(BASEURL+"/register",formData,{headers:headers})
  .then(function (response) {
    // handle success
    localStorage.setItem('TOKEN',response.data.token);
    localStorage.setItem('USER',JSON.stringify(response.data.user));
    const modalEl = document.getElementById('registermodal');
    bootstrap.Modal.getInstance(modalEl).hide();
    //showloggednot()
    
    SetupUi()
    showNot("New User Registered Successfully","success")
    console.log(response.data)
    
  })
  .catch(function (error) {
    // handle error
    
    const message=error.response.data.message
    showNot(message,'danger')
  })
}
function showNot(CustMessage,TypeOfNot){
  const alertPlaceholder = document.getElementById('success-alert')
  const appendAlert = (message, type) => {
    const wrapper = document.createElement('div')
    wrapper.innerHTML = [
      `<div class="alert alert-${type} alert-dismissible" role="alert">`,
      `   <div>${message}</div>`,
      '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
      '</div>'
    ].join('')

    alertPlaceholder.append(wrapper)
  }


    appendAlert(CustMessage, TypeOfNot)
    setTimeout(()=>{
     //const alerta = bootstrap.alert.getOrCreateInstance('#success-alert')
      //document.getElementById('success-alert').close();
    },4000)
    
  
}

function SetupUi(){
  const token=localStorage.getItem('TOKEN');
  const loginDiv=document.getElementById("login-div")
  const logoutDiv=document.getElementById('logout-div')
  const addbtn=document.getElementById('add-post');
  const addCom=document.getElementById('add-comment')
  if(token != null){
    if(addbtn != null){
      addbtn.style.visibility="visible";
    }
     
   
   loginDiv.style.setProperty('display',"none","important");
   logoutDiv.style.setProperty('display',"flex","important");
  
   const user=getCurrentUser()
   document.getElementById('nav-username').innerHTML=user.username;
   document.getElementById('nav-img').src=user.profile_image;
  getpost()
   
  }
  else{
    if(addbtn != null){
      addbtn.style.visibility="hidden";
    }
     
     loginDiv.style.setProperty('display',"flex","important");
     logoutDiv.style.setProperty('display',"none","important");
     addCom.style.visibility="hidden";
     getpost()
    
     
     
  }
}

function getCurrentUser(){
  let user=null;
  const storageUser=localStorage.getItem('USER');
  if(storageUser!=null){
     user=JSON.parse(storageUser)
  }
  return user;
  
} 

function logout(){
  localStorage.removeItem('TOKEN');
  localStorage.removeItem('USER');
  showNot('Logged out successfully',"success")
  SetupUi()
  getposts(true,1)
  
  
  
  
}
function CreateNewPost(){
  let postId=document.getElementById('post-id-inp').value;
  let isCreate=postId == null || postId == "";
  
  const title=document.getElementById('post-title-inp').value;
  const body=document.getElementById('post-body-inp').value;
  const image=document.getElementById('post-image-inp').files[0];
  const token=localStorage.getItem('TOKEN')
  let formData=new FormData()
  formData.append("title",title);
  formData.append("body",body);
  formData.append("image",image)
  
  console.log(title,body)
  let url=``
  const headers={
    "Content-Type":"multipart/form-data",
    "authorization":`Bearer ${token}`
  }
  if(isCreate){
    url=`${BASEURL}/posts`
    axios.post(url,formData,{headers:headers})
    .then(function (response) {
      // handle success
      const modalEl = document.getElementById('create-post-modal');
      bootstrap.Modal.getInstance(modalEl).hide();
      showNot("Your Post Has Been Created Successfully","success")
      getposts()
      console.log(response.data.data)
      getUser()
      getUserPosts()
      
    })
    .catch(function (error) {
      // handle error
      const message=error.response.data.message
      showNot(message,'danger')
    })
    
  }
  else{
    formData.append("_method", "put");
    url=`${BASEURL}/posts/${postId}`
    axios.post(url,formData,{headers:headers})
    .then(function (response) {
      // handle success
      const modalEl = document.getElementById('create-post-modal');
      bootstrap.Modal.getInstance(modalEl).hide();
      showNot("Your Post Has Been Updated Successfully","success")
      getposts()
      getUserPosts()
      console.log(response.data.data)
      
      
      
    })
    .catch(function (error) {
      // handle error
      const message=error.response.data.message
      showNot(message,'danger')
    })
  }
  
  
}
function PostClicked(PostId){
  window.location=`postDetails.html?PostId=${PostId}`
  
}

function addComment(){
  let commentBody=document.getElementById('comment-inp').value;
  let params={
    'body':commentBody
  }
  const token=localStorage.getItem('TOKEN');
  let url=`${BASEURL}/posts/${id_post}/comments`;
  axios.post(url,params,{
    headers:{
      "authorization":`Bearer ${token}`
    }
  })
  .then((response)=>{
    getpost()
    getposts(true,1)
    showNot("The comment has been created successfully","success");
  })
  .catch((error)=>{
    console.log(error.response.data.message);
    showNot(`${error.response.data.message}`,"danger");
  })
}

function editPostClicked(postId){
  axios.get(`${BASEURL}/posts/${postId}`)
    .then(res => {
      const post = res.data.data;
      document.getElementById('create-post').innerHTML="Update"
      document.getElementById('post-id-inp').value = post.id;
      document.getElementById('post-modal-title').innerHTML = "Update your post";
      document.getElementById('post-title-inp').value = post.title;
      document.getElementById('post-body-inp').value = post.body;
      

      new bootstrap.Modal(
        document.getElementById('create-post-modal')
      ).show();
      
    });
}
function addBtnClicked(){
  axios.get(`${BASEURL}/posts`)
    .then(res => {
      const post = res.data.data;
      document.getElementById('create-post').innerHTML="Create"
      document.getElementById('post-id-inp').value = "";
      document.getElementById('post-modal-title').innerHTML = "Create A New Post";
      document.getElementById('post-title-inp').value = "";
      document.getElementById('post-body-inp').value = "";
      

      new bootstrap.Modal(
        document.getElementById('create-post-modal')
      ).show();
      
    });
}


function deltePostClicked(postId){
  
    
      document.getElementById('delete-post-id-inp').value=postId

      new bootstrap.Modal(
        document.getElementById('delete-post-modal')
      ).show();
      
    
}
function ConfirmPostDelete(){
  const postid=document.getElementById('delete-post-id-inp').value
  const token=localStorage.getItem('TOKEN')
  const headers={
    "Content-Type":"multipart/form-data",
    "authorization":`Bearer ${token}`
  }
axios.delete(`${BASEURL}/posts/${postid}`,{headers:headers})
    .then(res => {
      const modalEl = document.getElementById('delete-post-modal')
        bootstrap.Modal.getInstance(modalEl).hide()
      getposts(true,1)
      showNot("Post deleted successfully","success")
      getUserPosts()
      getUser()

    })
    .catch((err)=>{
      const message=err.response.data.message
      showNot(message,'danger')
    })
}


function getUser(){
  
  const id=getCurrentUserID()

    axios.get(BASEURL+`/users/${id}`)
  .then(function (response) {
    const user=response.data.data;
    const image=user.profile_image
    const contentInfo=`
                                             <h5>
                                                <span>Email: </span>${user.email ?? '-'}
                                            </h5>
                                        <h5>
                                            <span>Username: </span>${user.username }
                                        </h5>
                                        <h5>
                                           <span>Name: </span> ${user.name}
                                        </h5>
    `;
    const secInfo=`
                                <span style="font-size: 50px;font-weight: 100;">
                                   ${user.posts_count} <span style="font-size: 25px;color:rgb(165, 163, 163)">Posts</span>
                                </span>
                                 <span style="font-size: 50px;display: block;font-weight: 100;">
                                   ${user.comments_count} <span style="font-size: 25px;color:rgb(165, 163, 163)">Comments</span>
                                </span>
    `
    document.getElementById('header-image').src=image
    document.getElementById('main-info').innerHTML=contentInfo;
    document.getElementById('sec-info').innerHTML=secInfo;
    document.getElementById('username-profile-tag').innerHTML=user.username;
    
    // handle success
   
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
}


function getUserPosts(){
    const user=getCurrentUser()
    const id=getCurrentUserID()
    toggleLoader(true)
    axios.get(BASEURL+`/users/${id}/posts`)
  .then(function (response) {
    toggleLoader(false)
    // handle success
    const posts=response.data.data.reverse();
    document.getElementById('user-post').innerHTML="";
    for (let post of posts){
      let isMyPost= user != null && post.author.id==user.id;
      let updateBtn=``
      
      if(isMyPost){
        updateBtn=`
                                  
                                  
                                  <button class="btn btn-outline-secondary" onclick="editPostClicked(${post.id})">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-repeat" viewBox="0 0 16 16">
                                        <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9"/>
                                        <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"/>
                                    </svg>
                                  </button>

                                  <button class="btn btn-outline-danger" onclick="deltePostClicked(${post.id})">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-x-square" viewBox="0 0 16 16">
                                      <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
                                      <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                                    </svg>
                                  
                                  </button>
                                  `
      }
      
       let content=`
       <div class="card shadow-sm my-3 ">
                        <div class="card-header d-flex justify-content-between align-items-center ">
                            <div>
                                <img class="rounded-circle border border-2" src="${post.author.profile_image}" alt="" width="40px" height="40px">
                                <span style="margin:auto 0px"><b>${post.author.username}</b></span>
                            </div>
                             
                            <div style="cursor:pointer;color:black">
                                  ${updateBtn}
                             </div>
                        </div>
                        <div class="card-body" onclick="PostClicked(${post.id})" style="cursor:pointer;">
                            <img class="w-100" src="${post.image}" alt="">
                            <h6 class="mt-1" style="color: rgb(173, 173, 173);">${post.created_at}</h6>
                            <h5>${post.title ?? "NO TITLE"}</h5>
                            <p>${post.body}</p>
                            <hr>

                            <div class="d-flex align-items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat" viewBox="0 0 16 16">
                                  <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105"/>
                                </svg>
                                <span style="margin:auto 5px">(${post.comments_count}) Comments
                                    <span id='posts-tags-${post.id}'>
                                        
                                    </span>
                                </span>
                                
                            </div>
                            
                        </div>
                    </div>
       
       `
       
       document.getElementById('user-post').innerHTML+=content;
    }
    
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
}




function UserClicked(userId){
  
  window.location=`profile.html?userid=${userId}`
}
function getCurrentUserID(){
  const urlParms=new URLSearchParams(window.location.search);
  const id_post=urlParms.get('userid')
  return id_post;
}
function profileClicked(){
  
  const user=getCurrentUser()
  const userId=user.id;
  window.location=`profile.html?userid=${userId}`
  
}


function toggleLoader(show=true){
  if (show){
    document.getElementById('loader').style.visibility="visible"
  }
  else{
    document.getElementById('loader').style.visibility="hidden"
  }
}

