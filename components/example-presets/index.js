import React from "react";
import Image from "next/image";
import DupinExample from "../../public/images/assets/dupin-example.webp";
import HaveshamExample from "../../public/images/assets/havesham-example.webp";
import HighburyExample from "../../public/images/assets/highbury-example.webp";

export default function ExamplePresets() {
  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <Image
        className="h-auto w-full"
        src={DupinExample}
        alt="Dupin Example"
        placeholder="blur"
        sizes="(min-width: 1200px) 680px, (min-width: 768px) 60vw, 100vw"
      />
      <Image
        className="h-auto w-full"
        src={HaveshamExample}
        alt="Havesham Example"
        placeholder="blur"
        sizes="(min-width: 1200px) 680px, (min-width: 768px) 60vw, 100vw"
      />
      <Image
        className="h-auto w-full"
        src={HighburyExample}
        alt="Highbury Example"
        placeholder="blur"
        sizes="(min-width: 1200px) 680px, (min-width: 768px) 60vw, 100vw"
      />
    </div>
  );
}
