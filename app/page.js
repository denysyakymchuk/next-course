import Image from "next/image";
import Link from "next/link";
import Posts from "@/app/components/Posts";

async function fetchData() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const result = await res.json();
    return result;
}

export default async function Home() {
    const posts = await fetchData();
  return (
      <div>
        <h1>Main page</h1>
            <Posts posts={posts} />
      </div>
  );
}
