export default function PostList({ post }) { 
    return (
        <article className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xs mb-8 w-[50vh]">
            <div className="w-[50vh] h-[30vh]">
                <img
                    alt=""
                    src={`http://localhost:4000/upload/${post.image_url}`} 
                    className="h-full w-full object-cover transform transition-transform duration-300 hover:scale-105 "
                />
            </div>

            <div className="p-4 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900">
                    {post.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm/relaxed text-gray-500">
                   {post.content}
                </p>
                <h1 className="pt-2 text-orange-900 font-medium ">Aurthor: {post.aurthor}</h1>
                

                <a href={`/detailpage/${post.id}`}className="group mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                    Find out more
                    <span aria-hidden="true" className="block transition-all group-hover:ms-0.5 rtl:rotate-180">
                        &rarr;
                    </span>
                </a>
            </div>
        </article>
    );
}
