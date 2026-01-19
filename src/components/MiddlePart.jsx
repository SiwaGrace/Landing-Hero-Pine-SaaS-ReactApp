import React from "react";

const MiddlePart = () => {
  return (
    <>
      <div className="w-3/5 mx-auto mt-20 flex  ">
        <h1 className="font-medium text-7xl  ">
          Customize your
          <span className="underline decoration-[var(--primary-3)] decoration-wavy decoration-8">
            {" "}
            meetings
          </span>
        </h1>
        <div>
          <p className="mb-8 text-[var(--primary-5)]">
            Pine is constantly improving to move fowrard through.
          </p>
          <button className="capitalize border-2  px-[18px] py-[5px] rounded-md bg-[var(--primary-2)] text-[var(--primary-1)]">
            get started
          </button>
        </div>
      </div>
      <div className="w-3/5 mx-auto mt-20  grid grid-cols-3 gap-8 mb-20 ">
        <div className="relative">
          <div className="absolute bg-white h-2/3 w-[180px] -inset-x-24 inset-y-14 flex flex-col items-center pt-4 rounded-lg">
            <img
              src="src/assets/img/woman1.jpg"
              alt=""
              className="w-[60px] h-[60px] rounded-[50%] mb-3"
            />
            <h1 className="font-bold text-xl capitalize mb-2">cody fisher</h1>
            <div className="h-2 w-4/5 bg-[var(--primary-8)] rounded-md mb-2"></div>
            <div className="h-2 w-3/5 bg-[var(--primary-8)] rounded-md mb-3"></div>

            <button className="px-5 py-2 bg-[var(--primary-3)] rounded-md flex items-center space-x-[4px]">
              <img
                src="src/assets/icon/plus-circle-svgrepo-com.svg"
                alt=""
                width="20px"
              />
              <span>Add to project</span>
            </button>
          </div>
          <div className=" h-[340px]">
            <img
              src="src/assets/img/man1.jpg"
              alt="man picture"
              className="h-[300px] w-full rounded-lg"
            />
            <div className="flex items-center mt-4 space-x-2">
              <img
                src="src/assets/icon/tick-svgrepo-com.svg"
                alt=""
                width="15px"
              />
              <h1>Pine is constantly improving.</h1>
            </div>
          </div>
        </div>
        <div className="h-[260px] p-5">
          <h1 className="font-bold text-xl capitalize mb-2">payment plans</h1>
          <div className="h-2 w-4/5 bg-[var(--primary-8)] rounded-md mb-2"></div>
          <div className="h-2 w-2/5 bg-[var(--primary-8)] rounded-md mb-3"></div>
          <div className="flex space-x-2 rounded-md bg-[var(--primary-3)] p-2 items-center">
            <img
              src="src/assets/icon/dollar-circle-svgrepo-com.svg"
              alt=""
              width="40px"
              className="rounded-md"
            />
            <div className="w-full">
              <div className="h-2 w-4/5 bg-[var(--primary-8)] rounded-md mb-2"></div>
              <div className="h-2 w-2/5 bg-[var(--primary-8)] rounded-md mb-3"></div>
            </div>
          </div>
          <img src="src/assets/img/chart1.png" alt="" className="w-full" />
        </div>
        <div className="h-[220px] pl-6 pt-5 ">
          <img
            src="src/assets/icon/start-favorite-svgrepo-com.svg"
            alt=""
            width="30px"
          />
          <p className="mt-6 text-[var(--primary-7)]">
            Pine is constantly improving to move fowrard through dashboard,
            statistics,data and verify and superior human resources.
          </p>
        </div>
      </div>
      <div className="w-[90vw] h-[120px]  bg-center bg-[url('src/assets/img/Untitled-design.png')] mx-auto mb-40 rounded-xl border">
        <div className="w-full h-full grid grid-cols-3 justify-between items-center px-40  bg-black opacity-60">
          <div className="text-center text-white ">
            <p className="uppercase font-medium text-lg text-[var(--primary-4)]">
              features
            </p>
            <h1 className="uppercase font-medium text-4xl text-white">+824k</h1>
          </div>
          <div className="text-center border-x-2 border-white">
            <p className="uppercase font-medium text-lg text-[var(--primary-4)]">
              clients
            </p>
            <h1 className="uppercase font-medium text-4xl text-[var(--primary-1)]">
              +102k
            </h1>
          </div>
          <div className="text-center ">
            <p className="uppercase font-medium text-lg text-[var(--primary-4)]">
              stats
            </p>
            <h1 className="uppercase font-medium text-4xl text-[var(--primary-1)]">
              +86k
            </h1>
          </div>
        </div>
      </div>
      <div className="w-[75vw] grid grid-cols-2  mx-auto h-[340px] mb-20 gap-20">
        <div>
          <h1 className="font-medium text-6xl mb-10  ">
            world className{" "}
            <span className="underline decoration-[var(--primary-3)] decoration-wavy decoration-7">
              dashboard
            </span>
          </h1>
          <p className="mb-8 text-[var(--primary-6)] w-[60%] font-medium">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
            similique voluptas.
          </p>
          <button className="capitalize border-2 border-[var(--primary-5)]  px-[18px] py-[5px] rounded-md text-[var(--primary-2)]">
            view all features
          </button>
        </div>
        <div className="bg-gray-200  bg-bottom relative grid grid-cols-2 ">
          <div className="absolute -inset-x-24 -inset-y-8 w-[280px] h-[400px]">
            <div className="h-[35%] bg-white p-4 mb-6 rounded-md">
              <div className="flex justify-between border-b pb-3">
                <h1 className="font-medium text-2xl capitalize">
                  total revenue
                </h1>
                <img
                  src="src/assets/icon/menu-4-svgrepo-com.svg"
                  alt=""
                  width="17px"
                />
              </div>
              <div className="flex space-x-2 mt-5 items-center">
                <img
                  src="src/assets/icon/dollar-round-svgrepo-com.svg"
                  alt=""
                  className=" w-[40px] rounded-3xl p-2 bg-[var(--primary-3)/]"
                />
                <p className="font-bold text-4xl">4.32K</p>
              </div>
            </div>

            <div className="bg-white rounded-md h-[58%] p-4">
              <div className="flex justify-between border-b pb-3">
                <h1 className="font-bold text-lg capitalize">balance</h1>
                <button className="capitalize   px-[18px] py-[5px] rounded-md bg-[var(--primary-2)] text-[var(--primary-1)]">
                  reserved
                </button>
              </div>
              <div className=" mt-5 ">
                <p className="font-bold text-2xl mb-3">$60,124.00</p>
                <div className="h-2 w-2/6 bg-[var(--primary-8)] rounded-md mb-5"></div>
                <button className="w-full px-5 py-2 bg-[var(--primary-3)] rounded-md flex justify-between items-center">
                  <span>Pine</span>
                  <div className="h-2 w-1/4 bg-[var(--primary-7)] rounded-md"></div>
                </button>
              </div>
            </div>
          </div>
          <div className="absolute inset-x-52 inset-y-[52px] w-[310px] h-[240px] bg-white p-5">
            <div className="flex justify-between  pb-3">
              <h1 className="font-medium text-2xl capitalize">
                income & expenses
              </h1>
              <img
                src="src/assets/icon/arrow-down-svgrepo-com.svg"
                alt=""
                width="17px"
              />
            </div>
            <img
              src="src/assets/img/chart2.png"
              alt=""
              className="w-full h-[170px]"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default MiddlePart;
