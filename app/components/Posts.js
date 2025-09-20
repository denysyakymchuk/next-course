import Link from "next/link";

export default function  Posts({posts}) {
    return (
        <div>
            {posts.map(post => (
                    <div key={post.id} className="post">
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                        <Link href={'/post/' + post.id}>More</Link>
                    </div>
                ))}
        </div>
        )
}