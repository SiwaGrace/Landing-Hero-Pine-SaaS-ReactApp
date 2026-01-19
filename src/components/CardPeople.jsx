import React from "react";

const CardPeople = () => {
  return (
    <div>
      <div className="w-[50vw] mx-auto h-[250px] mb-5 gap-10 text-center">
        <img
          src="src/assets/icon/leaves-svgrepo-com.svg"
          alt=""
          width="50px"
          className="mx-auto bg-[var(--primary-3)] p-3 rounded-[50%]"
        />
        <h1 className="font-bold text-5xl">
          Take a look at the latest
          <span className="underline decoration-[var(--primary-3)] decoration-wavy decoration-8">
            {" "}
            article from
          </span>
        </h1>
      </div>

      <div className="w-[90vw] grid grid-cols-4 mx-auto h-[310px] mb-20 gap-10 bg-white">
        <div className="h-full">
          <img
            src="src/assets/img/woman3.jpg"
            alt=""
            className="w-full h-[140px] rounded-lg"
          />
          <button className="px-2 bg-[var(--primary-3)] my-2 rounded-sm">
            Stories
          </button>
          <p className="font-medium text-xl">
            Lorem ipsum dolor sit amet consectetur colitunsit
          </p>
          <div className="flex space-x-4 items-center border-t-2 mt-2 pt-2 font-medium text-sm">
            <p>October 16, 2012</p>
            <p>4 min read</p>
          </div>
        </div>

        <div className="h-full">
          <img
            src="src/assets/img/woman3.jpg"
            alt=""
            className="w-full h-[140px] rounded-lg"
          />
          <button className="px-2 bg-[var(--primary-3)] my-2 rounded-sm">
            User experience
          </button>
          <p className="font-medium text-xl">
            Lorem ipsum dolor sit amet consectetur colitunsit
          </p>
          <div className="flex space-x-4 items-center border-t-2 mt-2 pt-2 font-medium text-sm">
            <p>October 16, 2012</p>
            <p>4 min read</p>
          </div>
        </div>

        <div className="h-full">
          <img
            src="src/assets/img/woman3.jpg"
            alt=""
            className="w-full h-[140px] rounded-lg"
          />
          <button className="px-2 bg-[var(--primary-3)] my-2 rounded-sm">
            Dashboard
          </button>
          <p className="font-medium text-xl">
            Lorem ipsum dolor sit amet consectetur colitunsit
          </p>
          <div className="flex space-x-4 items-center border-t-2 mt-2 pt-2 font-medium text-sm">
            <p>October 16, 2012</p>
            <p>4 min read</p>
          </div>
        </div>

        <div className="h-full">
          <img
            src="src/assets/img/woman3.jpg"
            alt=""
            className="w-full h-[140px] rounded-lg"
          />
          <button className="px-2 bg-[var(--primary-3)] my-2 rounded-sm">
            Whatever
          </button>
          <p className="font-medium text-xl">
            Lorem ipsum dolor sit amet consectetur colitunsit
          </p>
          <div className="flex space-x-4 items-center border-t-2 mt-2 pt-2 font-medium text-sm">
            <p>October 16, 2012</p>
            <p>4 min read</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPeople;
