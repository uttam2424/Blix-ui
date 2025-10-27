"use client";
import React from "react";
import { WavyBackground } from "../ui/wavy-background";

export function WavyBackgroundDemo() {
  return (
    <WavyBackground className="max-w-4xl mx-auto pb-40">
      <p
        className="text-2xl md:text-4xl lg:text-8xl text-white font-bold inter-var text-center">
        Blix.Ui
      </p>
      <p
        className="text-base md:text-lg mt-4 text-white font-normal inter-var text-center">
        create stunning ui components with blix.ui
      </p>
      <div className="flex gap-8 justify-center mt-8">
        <button className="bg-[#111827] text-white py-4 px-8 rounded-lg">Browse</button>
        <button className="bg-[#111827] text-white py-4 px-8 rounded-lg flex gap-2">How  to use
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 16 16">
            <path fill="currentColor" fill-rule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0v-6z" />
          </svg>
        </button>
      </div>
    </WavyBackground>
  );
}
