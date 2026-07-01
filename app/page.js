"use client"
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

// export async function getServerSideProps() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const data = await res.json();
//   return {
//     props: {
//       posts: data
//     }
//   };
// }





export default function Home() {
const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);


useEffect (() => {
  async function fetchData() {
   setLoading(true);
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?`);
    const data = await res.json();
    setPosts(data);
    setTimeout(() => {
      setLoading(false);
     }, 1000);
   
    console.log(data);
  }
  fetchData();

},[])

  return (
    <>
     <h1>This is the Home page</h1>

     {posts?.map(post => (
     <div key={post.id}>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </div>
     ))}
    </>
  );
}
