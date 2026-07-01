"use client"
import app from "../app/Navbar.module.css"
import Link from "next/link"

export default function Navbar() {
    // console.log(app)
    return (
    <nav className={app.nav}>
       <ul className={app.ul}>
        <Link href="/">
        <li><b>Home</b></li>
        </Link>
         <Link href="/posts">
        <li><b>Posts</b></li>
        </Link>
        <Link href="/users">
        <li><b>Users</b></li>
        </Link>
        <input placeholder="search..." types="text"></input>
       </ul>
    </nav>
    )
}