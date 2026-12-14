import LoginForm from "./components/LoginForm";
import UserList from "./components/UserList";
import "./App.css";
import "./index.css";

function App() {

  function handleLogin() {
    alert("Login Successful!");
  }

  return (
    <div>
      <LoginForm onLogin={handleLogin} />

      <hr />

      <UserList />
    </div>
  );
}

export default App;