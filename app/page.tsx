import Link from 'next/link';
import { TypewriterEffect } from './components/TypewriterEffect';
import { FadeInText } from './components/FadeInText';
import PhotoGrid from './components/PhotoGrid';
import ScrollDownArrow from './components/ScrollDownArrow';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="w-full text-3xl ml-auto text-center font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            <TypewriterEffect text="Hi! My name is Richard Li" />
          </h1>
          <FadeInText
            text="I'm currently studying Computer Science and Engineering @ UCLA. Some of my academic interests include computer vision, autonomous systems, robotics, and full-stack development. I also enjoy hiking, trying new restaurants, and watching movies. I'm open to any job/internship opportunities!"
          />
        </div>

        <video
          width="800"
          height="450"
          controls
          preload="metadata"
          className="rounded-lg w-full h-auto"
        >
          <source src="/drone_showcase.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row mt-8 items-center w-full justify-center">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
          >
            Projects
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/about-me"
            target="_blank"
            rel="noopener noreferrer"
          >
            About Me
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/socials"
            target="_blank"
            rel="noopener noreferrer"
          >
            Socials
          </Link>
        </div>

        <div className="mt-12 flex w-full justify-center">
          <ScrollDownArrow targetId="snapshots-section" />
        </div>
      </main>

      <div className="h-50 w-full bg-gradient-to-b from-black to-gray-600" />

      <div
        id="snapshots-section"
        className="flex w-full flex-col items-center justify-center bg-gray font-sans dark:bg-gray-600"
      >
        <div className="w-full relative my-8 flex items-center">
          <div className="flex-grow border-t border-white-300"></div>
          <span className="mx-4 flex-shrink text-2xl text-gray-50 dark:text-zinc-200">
            Snapshots of my work
          </span>
          <div className="flex-grow border-t border-white-300"></div>
        </div>
        <PhotoGrid />
        <span className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          2025 Kibo Robot Programming Challenge. ResNet for object counting and classification
        </span>
        <Image src="/IMG_0652.JPG" width={800} height={450} alt="Photo of me!" className="rounded-lg" />
        <span className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Autonomous drone setup for 2024 Aerospace Robotics Competition. 
        </span>
      </div>
    </div>
  );
}
