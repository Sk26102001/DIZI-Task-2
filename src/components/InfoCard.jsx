// src/components/InfoCard.jsx
import Button from './Button';

export default function InfoCard({ title, points }) {
  return (
    <div className="bg-blue-50 p-4 rounded-lg shadow-sm flex-1">
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside mb-4">
        {points.map((p, i) => <li key={i}>{p}</li>)}
      </ul>

      {/* "More" button at bottom */}
      <Button label="More" />
    </div>
  );
}
