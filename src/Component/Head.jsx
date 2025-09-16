export default function Head() {

    return (
        <>
            <header className="p-4 dark:bg-neutral-950 dark:text-white">
                <div className="container flex justify-between h-16 mx-auto">
                    <a rel="noopener noreferrer" href="#" aria-label="Back to homepage" className="flex items-center p-2">
                        <h1 className="text-4xl ">Daily Blog</h1>
                    </a>
                    <div>
                        <input type="text" className="border border-solid  rounded-lg w-96 h-12 mt-3 px-3" placeholder="Search....."/>
                    </div>
                    <div className="items-center flex-shrink-0 hidden lg:flex">
                        <button className="self-center px-8 py-3 rounded bg-white text-black mx-1 hover:text-sky-500 transition delay-100 duration-200 ease-in-out font-semibold">Sign in</button>
                        <button className="self-center px-8 py-3 font-semibold rounded bg-white text-black  hover:text-sky-500 transition delay-100 duration-200 ease-in-out">Sign up</button>
                    </div>
                    <button className="p-4 lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 dark:text-gray-800">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
                <span className="flex pt-6">
                    <span className="h-px flex-1 bg-gray-500"></span>
                </span>
            </header>


        </>
    )
}