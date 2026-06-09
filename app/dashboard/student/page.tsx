import StudentGrid from "@/components/students/StudentGrid";
import StudentControls from "@/components/students/StudentControls";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Students</h1>

      <StudentControls />

      <StudentGrid />
    </div>
  );
}