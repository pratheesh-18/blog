import { useEffect, useState } from "react";
import Head from "../../Component/Head";
import Header from "../../Component/Header";
import PostList from "../../Component/PostList";
import axios from "axios";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";


export default function Blog() {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 4
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  const [Posts, setPosts] = useState([]);
  const [newBlogs, setNewBlogs] = useState([])
  const [editorPosts, setEditorPosts] = useState([])
  const [HeroPost, setHeroPost] = useState([])
  console.log(HeroPost);
  

  const url = "http://localhost:4000/posts/";
  const api = 'http://localhost:4000/posts/trendingposts/'
  const editorapi = 'http://localhost:4000/posts/editorposts/'
  const heroPost = 'http://localhost:4000/posts/heroposts'


  useEffect(() => {
    axios
      .get(url)
      .then((res) => {
        console.log(res.data);
        const postItems = res.data.results
        setPosts(postItems);
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  useEffect(() => {
    axios
      .get(api)
      .then((res) => {
        console.log(res.data);
        const resent = res.data.results
        setNewBlogs(resent);
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  useEffect(() => {
    axios
      .get(editorapi)
      .then((res) => {
        console.log(res.data);
        const editor = res.data.results
        setEditorPosts(editor);
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }, [editorapi]);

  useEffect(() => {
    axios
      .get(heroPost)
      .then((res) => {
        console.log(res.data);
        const hero = res.data.results[0]
        setHeroPost(hero);
      })
      .catch((err) => console.error("Error fetching posts:", err));
  }, [heroPost]);



  return (
    <>
      <div>
        <Head />
        <Header />
        <div className="h-[100vh] relative">
          <img src={`/${HeroPost.image_url}`} alt="" className="w-full h-full brightness-50" />
          <h1 className="border border-solid bg-red-500 px-2 text-white rounded w-24 h-8 pt-1 absolute top-20 border-red-500 left-20">HOT NOW</h1>
          <h1 className="text-5xl w-[80vh]   tracking-wide leading-[7vh] font-bold  absolute top-36 left-20 text-white">{HeroPost.title}</h1>
          <p className="line-clamp-2 w-[70vh] absolute top-64 left-20 text-white">{HeroPost.content}</p>
         
        </div>
        <div>
          <h1 className="text-4xl px-10 pt-10 font-medium ">Trending Blogs:</h1>
          <Carousel responsive={responsive} className="mx-28 mt-10">
            {
              newBlogs.map((item) => (
                <PostList post={item} />
              ))
            }
          </Carousel>;
        </div>
        <div>
          <h1 className="text-4xl px-10 pt-10 font-medium ">Most Viwed Blogs:</h1>
          <Carousel responsive={responsive} className="mx-28 mt-10">
            {
              editorPosts.map((item) => (
                <PostList post={item} />
              ))
            }
          </Carousel>;
        </div>
        <div>
          <h1 className="text-4xl px-10 pt-5 font-medium ">All Blogs:</h1>
        </div>
        <div className="flex w-[198vh] justify-evenly flex-wrap mt-10 mx-7">
          {Posts.map((items) => (
            <PostList key={items.id} post={items} />
          ))}
        </div>

      </div>
    </>
  );
}
