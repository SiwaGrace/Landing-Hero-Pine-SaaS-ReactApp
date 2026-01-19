import React from "react";

const Footer = () => {
  return (
    <footer className="w-[98vw] mx-auto h-[350px] pt-[65px] flex flex-col justify-between bg-[url('src/assets/img/Untitled-design.png')] bg-bottom">
      <div className="flex text-white pl-[120px]">
        <div className="w-1/2 pr-[120px]">
          <div className="flex items-center space-x-3 mb-2">
            <img
              src="src/assets/icon/crown-svgrepo-com (1).svg"
              alt=""
              width="30px"
            />
            <p className="capitalize text-xl">pine</p>
          </div>

          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Architecto, expedita. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Dolorum, accusantium?
          </p>

          <div className="mt-4 flex space-x-3">
            <img
              src="src/assets/icon/facebook-176-svgrepo-com.svg"
              alt=""
              width="30px"
              className="bg-[var(--primary-3)] p-2 rounded-sm"
            />
            <img
              src="src/assets/icon/instagram-svgrepo-com.svg"
              alt=""
              width="30px"
              className="bg-[var(--primary-3)] p-2 rounded-sm"
            />
            <img
              src="src/assets/icon/twitter-154-svgrepo-com.svg"
              alt=""
              width="30px"
              className="bg-[var(--primary-3)] p-2 rounded-sm"
            />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <button className="capitalize border-2 px-[15px] py-[5px] rounded-md border-[var(--primary-5)]">
            register
          </button>
          <button className="capitalize border-2 px-[15px] py-[5px] rounded-md border-[var(--primary-5)]">
            features
          </button>
          <button className="capitalize border-2 px-[15px] py-[5px] rounded-md border-[var(--primary-5)]">
            pricing
          </button>
          <button className="capitalize border-2 px-[15px] py-[5px] rounded-md border-[var(--primary-5)]">
            contact
          </button>
        </div>
      </div>

      <div className="bg-[var(--primary-3)] pl-[120px]">
        <p className="font-medium">
          Copywrite &copy; Pine Theme-Powered by Flowbase
        </p>
      </div>
    </footer>
  );
};

export default Footer;
