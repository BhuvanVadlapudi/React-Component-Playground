import { Routes, Route, Link } from "react-router-dom";

import "./App.css";

import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForms";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Todo</Link> <Link to="/form">Form</Link>
        <Link to="/multiprogressbar">Multi Progress Bar</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/search">Search List</Link>
      </nav>


      <Routes>
        <Route path="/" element={<TodoApp />} />
        <Route path="/form" element={<UserForm />} />
        <Route path="/multiprogressbar" element={<MultiProgressBar />} />
        <Route path="/timer" element={<CountdownTimer />} />
        <Route path="/search" element={<SearchList />} />
      </Routes>
    </div>
  );
}

export default App;

{
  /* <Link to="/progress">Progress</Link> |{" "}
        <Link to="/timer">Timer</Link> |{" "}
        <Link to="/search">Search</Link> */
}

//  <Route path="/progress" element={<MultiProgressBar />} />
//         <Route path="/timer" element={<CountdownTimer />} />
//         <Route path="/search" element={<SearchList />} />
