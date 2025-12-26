import React from "react";

import config from "../config/index.json";
import GlobalReach from "./GlobalReach";
// import Divider from './Divider';

const About = () => {
  const { about } = config;
  const {
    title,
    subtitle,
    description,
    items: aboutList,
    callToAction,
  } = about;
  return (
    <div className={`py-12 bg-background`} id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            className={`text-base text-primary font-semibold tracking-wide uppercase`}
          >
            {title}
          </h2>
          <p className="w-full my-2 text-5xl font-bold leading-tight text-center">
            {subtitle.split(/\b(namakwala)\b/gi).map((part, i) => {
              const isNamakwala = part.toLowerCase() === "namakwala";
              return (
                <span
                  key={i}
                  className={isNamakwala ? "text-[rgb(199,163,101)]" : ""}
                >
                  {part}
                </span>
              );
            })}
          </p>
          <p className="mt-4 max-w-2xl text-md text-gray-500 lg:mx-auto">
            {description}
          </p>
        </div>

        <div className="mt-20 mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutList.map((about) => (
              <div
                key={about.name}
                className="
                  flex flex-col items-center text-center
                  p-8 bg-white
                  shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2
                  hover:shadow-xl hover:border-primary/40
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex items-center justify-center
                    h-14 w-14 rounded-xl
                    bg-background text-tertiary
                    border-2 border-primary
                    mb-5
                    transition-all duration-300
                    group-hover:scale-110
                  "
                >
                  <img className="h-7 w-7" src={about.icon} alt={about.name} />
                </div>

                {/* Heading */}
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {about.name}
                </h4>

                {/* Description */}
                <p className="text-base text-gray-600 leading-relaxed">
                  {about.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <a
          href={callToAction.href}
          className={`w-[200px]  mx-auto flex items-center justify-center px-8 py-1 border shadow border-transparent text-base font-medium rounded-md text-background bg-primary hover:bg-white hover:text-primary md:py-2 md:text-md md:px-10`}
        >
          {callToAction.text}
        </a>
        <div className="mt-10">
          <GlobalReach />
        </div>
      </div>
    </div>
  );
};

export default About;
