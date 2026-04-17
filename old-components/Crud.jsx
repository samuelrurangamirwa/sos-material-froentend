import React, { useEffect, useState } from "react";
import { useBeforeUnload } from "react-router-dom";

export default function Crud() {
  // fullname, username, age, gender
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [data, setData] = useState([]);
  const [updateRecord, setUpdateRecord] = useState(false);
  const [id, setId] = useState("");

  const API_URL = "http://localhost:3076";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (updateRecord) {
      // Update data
      
      try {
        const request = await fetch(`${API_URL}/user/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fullname, username, age, gender }),
        });

        const response = await request.json();
        console.log("Form updated successfully:", response);

        reset();
      } catch (error) {
        console.error("Error updating form:", error);
      }
    } else {
      // Create data
      try {
        const request = await fetch(`${API_URL}/user`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fullname, username, age, gender }),
        });

        const response = await request.json();
        console.log("Form submitted successfully:", response);

        reset();
      } catch (error) {
        console.error("Error submitting form:", error);
      }
    }
  };

  const reset = () => {
    setFullname("");
    setUsername("");
    setAge("");
    setGender("");
  };

  const handleFetch = async () => {
    const request = await fetch(`${API_URL}/users`);
    const response = await request.json();
    setData(response);
    // ...
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const handleUpdateRecord = (user) => {
    setUpdateRecord(true);
    setFullname(user.fullname);
    setUsername(user.username);
    setAge(user.age);
    setGender(user.gender);
    setId(user.id);
  };

  return (
    <div>
      {data.map((user, index) => (
        <div className={`key-${index}`} key={index}>
          <p>{user.fullname}</p>
          <p>{user.username}</p>
          <p>{user.age}</p>
          <p>{user.gender}</p>
          <button onClick={() => handleUpdateRecord(user)}>Update</button>
          <hr />
        </div>
      ))}
      <hr />
      <h2>{updateRecord ? "Update User" : "Create User"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Full name</label>
        <br />
        <input
          name="fullname"
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
        />
        <br />
        <label>Username</label>
        <br />
        <input
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <label>Age</label>
        <br />
        <input
          name="age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <br />
        <label>Gender</label>
        <br />
        <input
          name="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
