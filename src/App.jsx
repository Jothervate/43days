import './App.css';
import { HashRouter, NavLink } from 'react-router-dom';
import { Route ,Routes } from 'react-router-dom';

const Home= ()=>{
  return <p>這是首頁,歡迎!</p>
};

const Todo = () => {
  return <p>這是 Todo 頁面</p>;
};
const Login = () => {
  return <p>這是登入頁面</p>;
};
const Register = () => {
  return <p>這是註冊頁面</p>;
};



function App() {
  return (
    <div className="container">
      <HashRouter>
        <div className="nav-link">
          <NavLink to="/">
            <p>回到首頁</p>
          </NavLink>
          <NavLink to="/register">
            <p>註冊頁面</p>
          </NavLink>
          <NavLink to="/login">
            <p>登入頁面</p>
          </NavLink>
          <NavLink to="/todo">
            <p>Todo 頁面</p>
          </NavLink>
        </div>

        <hr/>
        {/* Routes, Route 練習區 */}
        {/* 練習區 */}
        <Routes>

          <Route path="/" element={<Home/>}/>

          <Route path='/todo' element={<Todo/>}/>

          <Route path="/login" element={<Login/>}/>

          <Route path="/register" element={<Register/>}/>

          <Route path="*" element={<p>查無此頁!(404)</p>}/>

        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
