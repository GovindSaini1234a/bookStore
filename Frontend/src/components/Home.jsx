import { Freebook } from "./Freebook";
import banner from "/Banner.jpg";

export const Home=()=>{
     return(
      <div>
      <div className="max-w-screen-2xl mx-auto md:px-20 px-4 py-3 flex my-20">
        <div className="w-1/2 mt-7">
          <h1 className="text-bold text-5xl">Welcome to our website.<span className="text-pink-400" >BookStore!!</span> </h1>
          <div className="text-xl mt-4">
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt blanditiis, hic nam, animi amet excepturi temporibus nulla impedit vitae fugiat non eligendi ducimus id, quia quibusdam molestiae cumque! A, reprehenderit!</p>
          </div>
        </div>
        <div className="w-1/2">
          <img src={banner} className="w-90 h-90 mx-20"/>
        </div>
      </div>
      <div className="text-center">
          <Freebook/>
      </div>
      </div>
     );
}