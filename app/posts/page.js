"use client"
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";
// export async function getServerSideProps() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const data = await res.json();
//   return {
//     props: {
//       posts: data
//     }
//   };
// }   

// export async function getServerSideProps() {
//   const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
//   const data = await res.data;
//   return {
//     props: {
//       posts: data
//     }
//   };
// }   


export default function Posts( ) {
const [posts, setPosts] = useState([]);

    useEffect (() => {
        async function fetchData() {
          const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
          setPosts(response.data);
          console.log(response.data);
        }
        fetchData();
      },[])


    return (
        <>
     <h1>This is the posts page</h1>
        {posts?.map(post => (
            <div key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          
        ))}
     </>
    )
}