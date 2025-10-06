/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import WordCloud from "react-d3-cloud";

type Topic = {
  text: string;
  value: number;
};

type Props = {
  formattedTopics: Topic[];
};

const WordCloudComponent = ({ formattedTopics }: Props) => {
  const theme = useTheme();
  const router = useRouter();

  // تحديد حجم النص بناءً على قيمة "value"
  const fontSizeMapper = (value: number) => Math.log2(value) * 5 + 16;

  // توليد زوايا عشوائية لتجنب تكرار نفس الاتجاه
  const rotateWord = () => {
    const angles = [0, 30, -30, 45, -45]; // زوايا مختلفة
    return angles[Math.floor(Math.random() * angles.length)];
  };

  // توليد لون عشوائي مع شفافية
  const generateRandomColor = () => {
    const h = Math.floor(Math.random() * 360); // قيمة اللون من 0 إلى 360 (لـ HSL)
    const s = Math.floor(Math.random() * 50) + 50; // تشبع اللون من 50% إلى 100%
    const l = Math.floor(Math.random() * 30) + 40; // سطوع اللون من 40% إلى 70%
    const a = (Math.random() * 0.5 + 0.4).toFixed(2); // شفافية من 0.4 إلى 0.9
    return `hsl(${h}, ${s}%, ${l}%, ${a})`; // اللون مع الشفافية
  };

  // التعامل مع النقر على الكلمات
  const handleWordClick = (word: Topic) => {
    router.push(`/quiz?topic=${word.text}`);
  };

  return (
    <div style={{ height: "550px" }}>
      <WordCloud
        data={formattedTopics}
        font="Arial"
        fontSize={(word: Topic) => fontSizeMapper(word.value)}
        rotate={rotateWord} // تخصيص الدوران لتحسين التوزيع
        padding={5} // زيادة التباعد بين الكلمات
        spiral="rectangular" // استخدام الشكل المستطيلي للتوزيع
        fill={(word: Topic) => generateRandomColor()} // تعيين لون عشوائي مع شفافية لكل كلمة
        onWordClick={handleWordClick}
      />
    </div>
  );
};

export default WordCloudComponent;
