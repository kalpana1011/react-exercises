"use client";
export default function Person() {
  let name = "Kalpana";

  const handleClick = () => {
    alert("Hello " + name);
    name = "Pandey";
    document.getElementById("name")!.textContent = "Hello " + name;
  };
  return (
    <>
      <section id="name">Hello {name}</section>
      <button onClick={handleClick}>Click Me</button>
    </>
  );
}
