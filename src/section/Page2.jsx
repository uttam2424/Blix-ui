import React from 'react'

import { loadSvgIcons } from '../utils/loadIcons';

const icons = loadSvgIcons();

export default function Page2() {
  return (
    <>
    <button className='text-3xl py-4 px-12 mt-4 ml-4 border border-gray-400 rounded-lg text-white'>Icons</button>
    <div className="h-screen w-full flex items-start text-white gap-8  p-8">
      <div className="flex flex-wrap gap-4 p-4">
        {icons.map((icon, index) => (
            <div
            key={index}
            className="flex flex-col items-center border border-gray-600 p-4 h-28 w-28 rounded-xl"
            >
            <img src={icon.src} alt={icon.name} className="w-10 h-10 text-white" />
            <h3 className="text-sm mt-2 text-center">{icon.name}</h3>
          </div>
        ))}
      </div>
    </div>
        </>
  )
}