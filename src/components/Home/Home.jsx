import React, { useState, useContext, useEffect } from 'react'
import style from './Home.module.css'
import { PostContext } from '../../Context/postContext'
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
export default function Home() {
  
  


function getAllPosts() {
    return axios.get(`https://linked-posts.routemisr.com/posts?limit=50`, {
      headers: {
        token: localStorage.getItem("UserToken"),
      },
    })
  }






 let {data , isError , isLoading , error} = useQuery({
queryKey  :["getPosts"] ,
 queryFn:getAllPosts ,



  })

  console.log(data?.data?.posts);
  
  // let { getAllPosts } = useContext(PostContext);
  // const [posts, setPosts] = useState([]);

  // async function getPosts() {
  //   let res = await getAllPosts();
  //   if (res.length) {
  //     console.log(res);
  //     setPosts(res);
  //   }
  // }

  // useEffect(() => {
  //   getPosts();
  // }, []);
if(isError){
  return <h3>{error.message}</h3>
}
if(isLoading){
  return <div className='spinner'></div>
}
  return (
    <>
      {data?.data?.posts.map((post) => (
        <div key={post.id} className='w-full md:w-[80%] lg:w-[60%] rounded-md my-8 p-4 bg-slate-500 mx-auto'>
          
          <div className='flex  justify-between items-center' >
<div className='flex  items-center  gap-4'>
  <img src={post.user.photo} className='size-[36px]'  alt="" />
  <p>{post.user.name}</p>
</div>
<div className='text-xs text-slate-400 '>
  {post.createdAt}
</div>

          </div>
         {post.body &&  <h2 className='text-black mb-4 text-center'>{post.body}</h2>}
          {post.image && <img src={post.image} className='w-full rounded-md ' alt="" />}
        </div>
      ))}
    </>
  );
}
