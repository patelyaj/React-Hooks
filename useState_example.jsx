// simple usecase: managing a simple counter
import React, { useState } from "react";

export function Counter() {
  // const [state, setState] = useState(initialValue);
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(prev => prev - 1)}>Decrement</button>
    </div>
  );
}

// Complex usecase: Updating an object (remember to spread current state!)
export function ProfileForm() {
  const [user, setUser] = useState({ name: "", email: "" });

  const updateName = (e) => {
    // We must spread the old state, otherwise 'email' would be lost
    setUser({ ...user, name: e.target.value });
  };

  return (
    <input value={user.name} onChange={updateName} placeholder="Name" />
  );
}