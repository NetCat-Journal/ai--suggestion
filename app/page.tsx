'use client';
import { useState } from "react";
import { formSubmit } from "./utils/action";
import { generateText } from "./utils/openai";

export default function Home() {

  const [formData, setFormData] = useState({
    whats_about: "",
  });
  const [title, setTitle] = useState("");
  const [paragraph, setParagraph] = useState("");

  //Getting data from backend
  const handleSubmit = async (formData: FormData) => {
    const res = await formSubmit(formData);
    const aiRes = await generateText(res.whats_about as string);
    setTitle(aiRes.title);
    setParagraph(aiRes.paragraph);

  }
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main>
        <form action={handleSubmit}>
          <input type="text" name="whats_about" placeholder="What your page is about">
          </input>
          <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">
            Submit
          </button>
        </form>
        {paragraph && <p>{paragraph}</p>
        }
      </main>
    </div>
  );
}
