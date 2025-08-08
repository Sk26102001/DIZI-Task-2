
export default function DetailSection() {
  const details = [
    { title: "Course Duration", content: "Complete syllabus in 3–4 Months with regular revision sessions." },
    { title: "Timings", content: "Preferred Time - Slot on student’s choice." },
    { title: "Books Covered", content: "NCERT, RS Aggarwal, RD Sharma, Exemplar" },
    { title: "Practice Material", content: "Regular Worksheets, Homework PDF, HOTS, and assignments." },
    { title: "Tests & Exams", content: "Weekly Tests, Topic-wise Quizzes, & Periodic Mock Exams." },
    { title: "Batch Shuffling", content: "Request a batch change if needed (subject to availability)." },
    { title: "Teachers", content: "CBSE-aligned experts with years of experience." },
  ];

  return (
    <div className="max-w-6xl  mx-auto  px-4 space-y-4 rounded-lg bg-purple-200 py-4">
      {details.map((d, i) => (
        <div key={i}>
          <h4 className="font-semibold text-purple-700">{d.title} :</h4>
          <p className="text-sm text-black-800">{d.content}</p>
        </div>
      ))}
    </div>
  );
}
