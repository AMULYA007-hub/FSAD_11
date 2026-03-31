import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  const [active, setActive] = useState("");

  return (
    <div className="dashboard">
      <h1>News Portal Dashboard</h1>

      <div className="button-group">
        <button onClick={() => setActive("local")}>Local Users</button>
        <button onClick={() => setActive("api")}>Users API</button>
        <button onClick={() => setActive("fake")}>Fake API Posts</button>
      </div>
      {active === "" && (
  <div className="default-text">
    👆 Please select an option above to view data
  </div>
)}

      {active === "" && <h3 style={{textAlign:"center"}}>Select an option</h3>}

      {active === "local" && <LocalUserList />}
      {active === "api" && <UserList />}
      {active === "fake" && <FakePostList />}
    </div>
  );
}

export default Dashboard;