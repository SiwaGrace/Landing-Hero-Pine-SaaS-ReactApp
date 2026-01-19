import React from "react";

const Header = () => {
  return (
    <>
      <div className="w-[98vw] my-1 mx-auto h-9 flex justify-center items-center space-x-2 font-medium bg-[var(--primary-3)]">
        <img src="src/assets/icon/crown-svgrepo-com.svg" alt="" width="25px" />
        <p>
          {" "}
          <a href="#" className="underline">
            Click here
          </a>{" "}
          to experience our integrations with platforms more easily.
        </p>
      </div>
      <nav className="w-[80vw] h-20 mx-auto flex  border-b  items-center">
        <a href="#" className="h-full w-1/5 flex items-center space-x-2">
          <img
            src="src/assets/icon/crown-svgrepo-com.svg"
            alt=""
            width="25px"
          />
          <span className="capitalize font-bold text-lg">pine</span>
        </a>
        <div className="w-4/5 h-full flex justify-between items-center">
          <div className="w-2/3 flex h-full justify-between items-center">
            {" "}
            <a
              href="#"
              className="capitalize text-[var(--primary-5)]  hover:py-[7px] hover:rounded-md hover:px-[15px] hover:bg-[var(--primary-4)] hover:font-medium hover:text-[var(--primary-2)]"
            >
              home
            </a>
            <a
              href="#"
              className="capitalize text-[var(--primary-5)]  hover:py-[7px] hover:rounded-md hover:px-[15px] hover:bg-[var(--primary-4)] hover:font-medium hover:text-[var(--primary-2)]"
            >
              company
            </a>
            <a
              href="#"
              className="capitalize text-[var(--primary-5)]  hover:py-[7px] hover:rounded-md hover:px-[15px] hover:bg-[var(--primary-4)] hover:font-medium hover:text-[var(--primary-2)]"
            >
              pricing
            </a>
            <a
              href="#"
              className="capitalize text-[var(--primary-5)]  hover:py-[7px] hover:rounded-md hover:px-[15px] hover:bg-[var(--primary-4)] hover:font-medium hover:text-[var(--primary-2)]"
            >
              product
            </a>
            <a
              href="#"
              className="capitalize text-[var(--primary-5)]  hover:py-[7px] hover:rounded-md hover:px-[15px] hover:bg-[var(--primary-4)] hover:font-medium hover:text-[var(--primary-2)]"
            >
              contact
            </a>
          </div>
          <div className="flex items-center space-x-5">
            <a href="" className="capitalize font-medium">
              login
            </a>
            <button className="capitalize border-2  px-[15px] py-[5px] rounded-md border-[var(--primary-5)]">
              register
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
