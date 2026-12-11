"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dropdown } from "@/components/ui/dropdown";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [isThala, setIsThala] = useState<"THALA" | "NOT_THALA" | "NONE">("NONE");
  const [isInputDisabled, setIsInputDisabled] = useState(false)
  
  const options = [
    { label: "Dhoni", value: "dhoni" },
    { label: "Cricket", value: "cricket" },
    { label: "Seven", value: "7" },
  ];

  const checkForThala = () => {
    setIsInputDisabled(true)
    const val = text.replace(/\s/g, "").length;
    if (val === 7) {
      setIsThala("THALA");
    } else {
      setIsThala("NOT_THALA");
    }
    setTimeout(() => {
      setIsThala("NONE");
      setIsInputDisabled(false)
    }, 3000);
  };

  return (
    <div className=" text-center pt-32 flex flex-col items-center justify-center space-y-8">
      <h2 className="text-3xl font-bold">Thala for a reason</h2>
      
      <div className="w-64 mx-auto">
        <Dropdown 
          options={options} 
          onSelect={(val) => setText(val)} 
          placeholder="Select a Thala term"
        />
      </div>

      <div className="flex items-center gap-2">
        <Input
          placeholder="Enter Text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          disabled={isInputDisabled}
        />
        <Button onClick={checkForThala}>Check For Thala</Button>
      </div>

      {isThala === "THALA" && <h3 className="mt-4 text-xl text-green-600 animate-bounce">Wohooooooooooo, {text} IS THALA FOR A REASON!!</h3>}
      {isThala === "NOT_THALA" && <h3 className="mt-4 text-xl text-red-600 font-mono italic">{text} NOT THALA :(</h3>}
    </div>
  );
}
