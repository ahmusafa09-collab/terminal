import React from "react";
import CardProfile from "./CardProfile";

function SideBar(){
    return(
        <div className="w-[300px] h-[500px] bg-white rounded-2xl">
            <CardProfile/>

            <div className="p-5 border-t border-gray-400">
                <div className="flex gap-5 items-center">
                    <img src="/public/home.png" alt="" height={25} width={25} />
                    <h1>Home</h1>
                </div>
                <div className="flex gap-5 items-center">
                    <img src="/public/home.png" alt="" height={25} width={25} />
                    <h1>Home</h1>
                </div>
            </div>
        </div>
    )
}

export default SideBar