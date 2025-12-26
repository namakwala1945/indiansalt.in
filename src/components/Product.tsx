import React from "react";
import config from "../config/index.json";
import Divider from "./Divider";
import CertificationSlider from "./CertificationSlider";

const Product = () => {
  const { product } = config;
  const [firstItem, secondItem] = product.items;

  const currentYear = new Date().getFullYear();
  const titleWords = product.title.split(" ");

  return (
    <section className="bg-background py-8" id="product">
      <div className="container max-w-5xl mx-auto m-8">
        {/* TITLE */}
        <h1 className="w-full my-2 text-5xl font-bold leading-tight text-center">
          {titleWords.map((word, index) => {
            const isLastWord = index === titleWords.length - 1;

            return (
              <span
                key={index}
                className={isLastWord ? "text-primary" : "text-black"}
              >
                {word}{" "}
              </span>
            );
          })}
          {currentYear}
        </h1>

        {/* DIVIDER */}
        <Divider/>
       {/* FIRST BLOCK */}
        <div className="flex flex-wrap">
          <div className="w-5/6 sm:w-1/2 p-6 mt-5 md:mt-8 lg:mt-12">
            <h3 className="text-3xl text-gray-800 font-bold leading-none mb-3">
              {firstItem?.title}
            </h3>
            <p className="text-gray-600">{firstItem?.description}</p>
            <div className="rounded-md shadow mt-4">
              <a
                href={firstItem?.callToAction.href}
                className={`w-full flex items-center justify-center px-8 py-1 border border-transparent text-base font-medium rounded-md text-background bg-primary hover:bg-white hover:text-primary md:py-2 md:text-md md:px-10`}
              >
                {firstItem?.callToAction.text}
              </a>
            </div>
          </div>

          <div className="w-full sm:w-1/2 p-6">
            <img
              className="h-6/6"
              src={firstItem?.img}
              alt={firstItem?.title}
            />
          </div>
        </div>

        {/* SECOND BLOCK */}
        <div className="flex flex-wrap flex-col-reverse sm:flex-row">
          <div className="w-full sm:w-1/2 p-6">
            <img
              className="h-6/6"
              src={secondItem?.img}
              alt={secondItem?.title}
            />
          </div>

          <div className="w-full sm:w-1/2 p-6 mt-20">
            <h3 className="text-3xl text-gray-800 font-bold leading-none mb-3">
              {secondItem?.title}
            </h3>
            <p className="text-gray-600 mb-8">
              {secondItem?.description}
            </p>
            <div className="rounded-md shadow mt-4">
              <a
                href={secondItem?.callToAction.href}
                className={`w-full flex items-center justify-center px-8 py-1 border border-transparent text-base font-medium rounded-md text-background bg-primary hover:bg-white hover:text-primary md:py-2 md:text-md md:px-10`}
              >
                {secondItem?.callToAction.text}
              </a>
            </div>
          </div>
        </div>
      </div>
      <Divider/>
      <CertificationSlider/>
    </section>
  );
};

export default Product;
