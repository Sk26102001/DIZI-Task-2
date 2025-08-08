
import React from "react";
import HeroSection from "../components/HeroSection";
import Tabs from "../components/Tabs";
import InfoCard from "../components/InfoCard";
import DetailSection from "../components/DetailSection";

export default function CoursePage() {
  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-6">
      {/* Responsive content wrapper with max width */}
      <div className="max-w-screen-xl mx-auto w-full">
        <HeroSection />
        <Tabs>
          {/* Overview Tab */}
          <div className="flex flex-col lg:flex-row gap-4">
            <InfoCard
              title="Focus"
              points={[
                "Strong Maths Foundation",
                "Speed & Accuracy",
                "Concept Clarity",
              ]}
            />
            <InfoCard
              title="Key Features"
              points={[
                "Full CBSE Syllabus Coverage",
                "Focus on Scoring Topics",
                "Exam Strategies",
              ]}
            />
            <InfoCard
              title="Aim"
              points={[
                "Solve every type of question—whether it's for school exams or boards",
                "Learn how to write answers that score full marks",
              ]}
            />
          </div>

          {/* Course Details Tab */}
          <DetailSection />
        </Tabs>
        <div className="h-7" />
      </div>
    </div>
  );
}

