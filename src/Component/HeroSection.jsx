export default function HeroSection({post}){
    return(
        <>
          <div>
            <div className="h-[20vh] w-[30vh]">
            <img src={`/t3.webp`} alt=""  className="w-full h-full"/>
            <h1 className="text-white text-xl mt-4">{post.title}</h1>
            </div>
            
          </div>
        </>
    )
}