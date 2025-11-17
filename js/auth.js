document.getElementById("auth").innerHTML = `
  <div class="module">
    <h2>Login</h2>
    <input type="text" placeholder="Username" />
    <input type="password" placeholder="Password" />
    <button onclick="login()">Login</button>
    <h2>Register</h2>
    <input type="text" placeholder="New Username" />
    <input type="password" placeholder="New Password" />
    <button onclick="register()">Register</button>
  </div>
`;

function login() {
  alert("Login logic goes here");
}

function register() {
  alert("Register logic goes here");
}