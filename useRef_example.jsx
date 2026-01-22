// // useRef usecase: Changing the style of an element directly
// import React, { useRef } from "react";

// function ColorChanger() {
//   // 1. Create a "box" to hold our element reference
//   const divRef = useRef(null);

//   const changeToBlue = () => {
//     // 2. Access the real DOM element via .current and change its style
//     divRef.current.style.backgroundColor = "skyblue";
//     divRef.current.innerText = "I am now Blue!";
//   };

//   const changeToRed = () => {
//     divRef.current.style.backgroundColor = "tomato";
//     divRef.current.innerText = "I am now Red!";
//   };

//   return (
//     <div style={{ textAlign: "center", padding: "20px" }}>
//       {/* 3. Attach the ref to the div */}
//       <div 
//         ref={divRef} 
//         style={{ width: "200px", height: "100px", border: "1px solid black", margin: "10px auto" }}
//       >
//         Original Box
//       </div>

//       <button onClick={changeToBlue}>Make Blue</button>
//       <button onClick={changeToRed}>Make Red</button>
//     </div>
//   );
// }

// export default ColorChanger;



// Key Points to Remember
// 1. The .current Property
// When you call useRef(), it returns an object with a single property called current.

// Initialization: const myRef = useRef(initialValue);

// Accessing: You must always use myRef.current to read or write the value.

// 2. No Re-renders
// This is the most important rule. Updating a ref does not trigger a re-render.

// If you change myRef.current = "new value", the component will not update on the screen.

// Use case: Store data that your code needs to track (like a timer ID or a previous state) but doesn't need to be displayed to the user.

// 3. Persistence (Memory)
// Unlike a regular variable declared inside a function (which gets reset to its initial value every time the component re-renders), a ref persists. It keeps its value even if the component re-renders 100 times.

// 4. Direct DOM Access
// React usually handles the DOM for you (Declarative). useRef allows you to step outside of React and talk to the browser directly (Imperative).

// Common uses: Focusing an input, scrolling to a specific div, or getting the height/width of an element.

// Ref Attachment: You connect it to an element using the ref attribute: <div ref={myRef} />. React will automatically set myRef.current to that DOM node once it loads.