import { useEffect, useState } from "react";

function Ex_UseEffect_DarkMode() {
  const [dark, setDark] = useState(false);

  useEffect(()=>{
    console.log("Welcome to Dark Mode")
  },[dark])

  return (
    <div
     style={{

        backgroundColor: dark ? "black" : "white",

        color: dark ? "white" : "black",

        height: "100vh",

        width: "100vw",

        margin: 0,

        display: "flex",

        flexDirection: "column",

        justifyContent: "center",

        alignItems: "center",
      }}
    >

      <h1>{dark ? "Dark Mode" : "Light Mode"}</h1>
      <button onClick={()=> setDark(!dark)}>Change Theme</button>
    </div>
  );
}
export default Ex_UseEffect_DarkMode;
