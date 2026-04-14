import Posts from '@/component/Posts';
import React, { Suspense } from 'react';

const PostPage = () => {
    const postsPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json())
    return (
        <div>
            <Suspense fallback={ <h1 className='text-3xl text-red-500'>Loadind....</h1>
            }>
                <Posts postsPromise={postsPromise}></Posts>
            </Suspense>
        </div>
    );
};

export default PostPage;