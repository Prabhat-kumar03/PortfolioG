import React from 'react'

function About() {
    return (
        <div className="conatiner bg-transparent m:0 p:0 w-full min-h-screen overflow-hidden">
            <div className="items-center text-center text-4xl  text-white font-bold mb-10 mt-10">
                About Me
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 p-10">
                <div className="backdrop-blur-lg bg-gray-600/40 p-4 rounded-2xl">
                    <div className="items-center text-center text-2xl  text-white mb-10 mt-10">
                        Professional 
                    </div>
                    <div className="text-xl text-blue-400">
                        <p>I am Prabhat Kumar. I am a recent graduate with majors in Computer Science and Engineering.</p>
                        <p>Currently am looking for an opportunity to contribute my technical skills as an intern.</p>
                        <p>I am equipped with skills like frontend as well as backend technologies.</p>
                        <p>My core skills include frameworks like React.Python is my major programming language and also am aware of git version control.</p>
                        <p>Am open to learn new technologies and implement my skills to meaningful projects in a collaborative team environment.</p>
                    </div>
                </div>
                <div className="backdrop-blur-lg bg-gray-600/40 p-4 rounded-2xl">
                    <div className="items-center text-center text-2xl  text-white mb-10 mt-10">
                        Personal 
                    </div>
                    <div className="text-xl text-blue-400">
                        <p>I am Prabhat Kumar. I come from a small village in Deoria U.P and I belong to an Extended family.</p>
                        <p></p>
                        <p>I’m passionate about web development and continuously explore new tehnologies.</p>
                        <p>I’m good at management and maintenance, which helps me stay organized and efficient in my work.</p>
                        <p>In my free time, I enjoy playing outdoor games like Volleyball and Kabaddi, watching anime, and listening to music — they help me stay active and creative.</p>
                        <p>Rest of the details are in the postfolio itself.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
