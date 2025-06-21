import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const mockCourses = [
  {
    id: 1,
    name: "Python",
    description:
      "lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum",
    progress: 65,
    color: "bg-blue-600",
    icon: "/python.png",
  },
  {
    id: 2,
    name: "JavaScript",
    description:
      "lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum",
    progress: 45,
    color: "bg-yellow-500",
    icon: "/js.png",
  },
  {
    id: 3,
    name: "Go http",
    description:
      "lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum",
    progress: 30,
    color: "bg-cyan-500",
    icon: "/go.png",
  },
  {
    id: 4,
    name: "Rust",
    description:
      "lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum",
    progress: 80,
    color: "bg-red-600",
    icon: "/rust.png",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-[#919191] flex flex-col pt-24">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold mb-8 text-white">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {mockCourses.map((course) => (
            <div
              key={course.id}
              className="border border-[#535353] rounded-lg p-6 bg-black text-white"
            >
              <div className="flex items-center mb-4">
                {course.icon && (
                  <img src={course.icon} className="w-12 h-12 mr-4" />
                )}
                <h3 className="text-xl font-bold text-white">{course.name}</h3>
              </div>
              <p className="text-white text-sm mb-4 leading-relaxed">
                {course.description}
              </p>
              <Progress value={course.progress} className="h-2" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Courses</h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-[#919191]   border border-[#535353]"
          >
            Find more Gyfts
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockCourses.map((course) => (
            <div
              key={`all-${course.id}`}
              className="border border-[#535353] rounded-lg p-6 bg-black"
            >
              <div className="flex items-center">
                {course.icon && (
                  <img src={course.icon} className="w-12 h-12 mr-4" />
                )}
                <h3 className="text-xl font-bold text-white">{course.name}</h3>
              </div>
              <p className="text-[#919191] text-sm leading-relaxed">
                {course.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
