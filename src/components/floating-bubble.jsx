import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

const FloatingBubble = () => {
  const [randomText, setRandomText] = useState("");
  const [intros, setIntros] = useState(["Loading..."]);

  useEffect(() => {
    const fetchIntros = async () => {
      const docRef = doc(db, "config", "main");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().intros?.length > 0) {
        const fetchedIntros = docSnap.data().intros;
        setIntros(fetchedIntros);
        setRandomText(fetchedIntros[Math.floor(Math.random() * fetchedIntros.length)]);
      } else {
        setIntros(["Taher Dodia"]);
        setRandomText("Taher Dodia");
      }
    };
    fetchIntros();
  }, []);

  const getRandomIntro = () => {
    return intros[Math.floor(Math.random() * intros.length)];
  };

  const handleMouseEnter = () => {
    setRandomText(getRandomIntro());
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      className="w-[150px] transform cursor-pointer rounded-base border-2 border-primary bg-background p-2 duration-75 ease-in hover:scale-125 hover:bg-primary hover:text-secondary hover:outline-secondary"
    >
      <p className="text-center font-cera text-sm font-bold">{randomText}</p>
    </div>
  );
};

export default FloatingBubble;
