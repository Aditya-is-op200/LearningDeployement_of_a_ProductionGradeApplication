require('dotenv').config()
//For accessing variables use process.env.__            ___ dash represnts whatever variable u have stored in the .env file

//The below has come from express js 
const express = require('express');
/*the above line is the alternate way of writing->
import express from "express"
*/ 
const app = express();
/* App is a very powerful variable
Understand it like this -> Math.pie , Math.sqrt ye sab karsakte to waise hi App me bhi bohot saari functionalities aajati .
*/

/*responds with a json object the githubData.get line
Learning something in the end ->
*/
const githubData = {
  "login": "Aditya-is-op200",
  "id": 178165993,
  "node_id": "U_kgDOCp6Y6Q",
  "avatar_url": "https://avatars.githubusercontent.com/u/178165993?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Aditya-is-op200",
  "html_url": "https://github.com/Aditya-is-op200",
  "followers_url": "https://api.github.com/users/Aditya-is-op200/followers",
  "following_url": "https://api.github.com/users/Aditya-is-op200/following{/other_user}",
  "gists_url": "https://api.github.com/users/Aditya-is-op200/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Aditya-is-op200/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Aditya-is-op200/subscriptions",
  "organizations_url": "https://api.github.com/users/Aditya-is-op200/orgs",
  "repos_url": "https://api.github.com/users/Aditya-is-op200/repos",
  "events_url": "https://api.github.com/users/Aditya-is-op200/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Aditya-is-op200/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Aditya Singh",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": "A student at NMIT , learning to code.",
  "twitter_username": null,
  "public_repos": 18,
  "public_gists": 0,
  "followers": 1,
  "following": 1,
  "created_at": "2024-08-12T11:59:42Z",
  "updated_at": "2026-07-01T13:44:25Z"
}
const port = process.env.PORT || 4000;
//there are 65k ports , many of them are free , 3000 ki jagah 4000 bhi use kar sakte the 

app.get('/', (req, res) => {
  res.send('Hello HomePageWorld!');
});

app.get('/twitter' , (req , res) =>{
  res.send('hello twitter');
});
app.get('/login' , (req , res)=>{
  res.send('<h1>Hello , Login at Chai aur code</h1>')
});

app.get('/github', (req, res) => {
    res.json(githubData)
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
// app.listen(process.env.PORT , () => {
//   console.log(`Example app listening on port in production ${process.env.PORT}`);
// });
