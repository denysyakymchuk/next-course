import Link from "next/link";
import Post from "@/app/components/Post";

export  async function generateMetadata({params, searchParams}) {
    const post = await postData(params.id);
    return {
        title: post.title,
        description: post.body
    }
}

async function postData(id) {
    const p = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);
    const result = await p.json();
    return result;
}

const PagePost = async ({params}) => {
    const postInfo = await postData(params.id);
    return (
        <div className='post'>
            <Post post={postInfo} />
        </div>
    )
}

export default PagePost