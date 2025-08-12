"use client"; 
import React from "react";
import { useRouter } from "next/navigation";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/app/components/ui/draggableCards";
import { FlipWords } from "@/app/components/ui/flip-words";

export default function Home() {

  const router = useRouter();
  const words = ["Recommendation", "Trending Styles", "Image-Search", "Outfit Ideas" , "Fashion News", "Style Guides", "Fashion Trends"];
  const items = [
  {
    title: "Shirts",
    image: "/shirt-main.jpg",
    className: "absolute top-[5%] left-[12%] rotate-[2deg] bg-amber-50 z-20",
  },
  {
    title: "Crop Tops",
    image: "/tees.jpg",
    className: "absolute top-[6%] right-[12%] rotate-[5deg] bg-amber-50 z-40",
  },
  {
    title: "Dresses",
    image: "/dress-top.jpg",
    className: "absolute top-[0%] right-[0%] rotate-[-5deg] bg-amber-50 z-10",
  },
  {
    title: "Dresses",
    image: "/dress-main.jpg",
    className: "absolute top-[35%] left-[0%] rotate-[8deg] z-10",
  },
  {
    title: "Jackets",
    image: "/jacket.jpg",
    className: "absolute top-[52%] left-[15%] rotate-[-7deg] bg-amber-50 -z-1",
  },
  {
    title: "Tees",
    image: "/shirt.jpg",
    className: "absolute top-[45%] right-[15%] rotate-[10deg] z--1",
  },
  {
    title: "Pants",
    image: "/pants.jpg",
    className: "absolute top-[40%] right-[0%] rotate-[-9deg] z--1",
  },
];


  return (
    <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip bg-amber-50">
    <div className="h-[40rem] flex flex-col justify-center items-center px-4 -z-1 space-y-6">
  {/* FlipWords text */}
  <div className="text-4xl font-normal text-gray-800 text-center">
    Get
    <FlipWords words={words} duration={1000} /> <br />
  </div>

  {/* Next button */}
  <button
          onClick={() => router.push("/search")}
          className="px-8 py-0.5 border-2 border-[#a00a11] bg-amber-50 uppercase text-[#a00a11] rounded-full hover:bg-[#a11001]/10 hover:text-[#a00a11] transition-colors duration-300"
        >
          Next
        </button>
</div>

      {items.map((item) => (
        <DraggableCardBody className={item.className} >
          <img
            src={item.image}

            alt={item.title}
            className="pointer-events-none relative z-10 h-80 w-80 object-cover bg-[#e50010]"
          />
          <h3 className="mt-4 text-center text-2xl font-bold text-[#a00a11]">
            {item.title}
          </h3>
        </DraggableCardBody>
    
      ))}
    </DraggableCardContainer>
    
  );
}
