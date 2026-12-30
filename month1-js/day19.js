/*fetch*/

//get a JSON-object with latest commits from GitHub using async await 
{
let url = 'https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits';
let response = await fetch(url);

let commits = await response.json(); // read response body and parse as JSON

console.log("usingAsync method:\n",commits[0].author.login);
}

//get a JSON-object with latest commits from GitHub using promise
{
fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits')
  .then(response => response.json())
  .then(commits => console.log("usingPromise method:\n",commits[0].author.login));

}

//To get the response text, await response.text() instead of .json():

{
let response = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits');

let text = await response.text(); // read response body as text

console.log("usingText not a json method:\n", text.slice(0, 80) + '...');
}

// to handle the error 404  from the  site you need to use .ok method
{
const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts/99999"
);
if (!response.ok) {
    console.log(`HTTP error: ${response.status}`);
}
}

//tasks from AI

{
async function getPosts(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    };
    const data = await response.json();
    console.log(response.status);
    console.log(response.ok);
    console.log(data[0]);

};

getPosts();
}

{
async function getUser(){
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    };
    const data = await response.json();
    console.log(response.status);
    console.log(response.ok);
    console.log(data.name,'\n', data.email);

};

getUser();
}

{
async function createPost(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts',
    {
    method: 'POST',
    body: JSON.stringify({
        title: 'My test post',
        body: 'Created using Fetch API',
        userId: 1,
    }),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
    }
    );
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    };
    const data = await response.json();
    console.log(response.status);
    console.log(response.ok);
    console.log(data);

};

createPost();
}

{
async function getInvalidPost(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/99999');
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    };
    const data = await response.json();
    console.log(response.status);
    console.log(response.ok);

};

getInvalidPost();
}

