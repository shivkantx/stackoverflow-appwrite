"use client";
import React from "react";
import dynamic from "next/dynamic";
const Meteors = dynamic(() => import("@/components/magicui/meteors").then(m => m.Meteors), { ssr: false });
const IconCloud = dynamic(() => import("@/components/magicui/icon-cloud"), { ssr: false });
export default function HomeEffects() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setShow(mq.matches);
    update(); mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  if (!show) return null;
  return (<>
    <Meteors number={30} />
    <div className="absolute bottom-20 flex justify-center">
      <IconCloud iconSlugs={["react","nextdotjs","typescript","javascript","appwrite","tailwindcss","vercel","github"]} />
    </div>
  </>);
}
