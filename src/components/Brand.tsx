import React from "react";
import config from "../config/index.json";
import BrandGrid from "./BrandGrid";
import Divider from "./Divider";

const Brand = () => {
  const { company } = config;
  const { logo, name: companyName } = company;
  // const { socialMedia } = brand;

  return (
    <section
      id="brand"
      className="mx-auto container xl:px-20 lg:px-12 sm:px-6 px-4 py-16"
    >
      {/* LOGO */}
      <div className="flex justify-center mb-5">
        <img src={logo} alt={companyName} className="w-20 h-20" />
      </div>
      <Divider />
      {/* BRAND GRID */}
      <BrandGrid />
      {/* SOCIAL */}
      {/* <div className="flex justify-center gap-8 mt-14">
        {socialMedia.github && (
          <a href={socialMedia.github} target="_blank" rel="noreferrer">
            <span className="hover:text-primary">GitHub</span>
          </a>
        )}
        {socialMedia.linkedin && (
          <a href={socialMedia.linkedin} target="_blank" rel="noreferrer">
            <span className="hover:text-primary">LinkedIn</span>
          </a>
        )}
        {socialMedia.twitter && (
          <a href={socialMedia.twitter} target="_blank" rel="noreferrer">
            <span className="hover:text-primary">Twitter</span>
          </a>
        )}
      </div> */}

      {/* FOOTER */}
      <p className="text-center text-md text-gray-500 mt-6">
        © {new Date().getFullYear()}{" "}
        <a href="https://www.namakwala.com/">NAMAKWALA</a>. All rights reserved.
      </p>
    </section>
  );
};

export default Brand;
