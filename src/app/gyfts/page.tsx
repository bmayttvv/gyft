"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SlidersHorizontal, Plus, X } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Course = {
  id: number;
  name: string;
  description: string;
  color: string;
  icon: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  type?: "Official" | "Community" | "AI Generated";
  updatedAt?: Date;
  createdAt?: Date;
  popularity?: number;
};

const mockCourses: Course[] = [
  {
    id: 1,
    name: "Python",
    description: "Learn Python programming from scratch",
    color: "bg-blue-600",
    icon: "/python.png",
    category: "Programming",
    difficulty: "Beginner",
    type: "Official",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-06-20"),
    popularity: 95,
  },
  {
    id: 2,
    name: "JavaScript",
    description: "Master modern JavaScript development",
    color: "bg-yellow-500",
    icon: "/js.png",
    category: "Web Development",
    difficulty: "Intermediate",
    type: "Community",
    createdAt: new Date("2023-03-10"),
    updatedAt: new Date("2023-06-18"),
    popularity: 87,
  },
  {
    id: 3,
    name: "Go http",
    description: "Build web servers with Go",
    color: "bg-cyan-500",
    icon: "/go.png",
    category: "Backend",
    difficulty: "Advanced",
    type: "Official",
    createdAt: new Date("2023-02-05"),
    updatedAt: new Date("2023-06-15"),
    popularity: 76,
  },
  {
    id: 4,
    name: "Rust",
    description: "Systems programming with Rust",
    color: "bg-red-600",
    icon: "/rust.png",
    category: "Systems Programming",
    difficulty: "Advanced",
    type: "AI Generated",
    createdAt: new Date("2023-04-22"),
    updatedAt: new Date("2023-06-10"),
    popularity: 68,
  },
  {
    id: 5,
    name: "Python Data Science",
    description: "Data analysis with Python",
    color: "bg-blue-600",
    icon: "/python.png",
    category: "Data Science",
    difficulty: "Intermediate",
    type: "Official",
    createdAt: new Date("2023-01-25"),
    updatedAt: new Date("2023-06-05"),
    popularity: 92,
  },
  {
    id: 6,
    name: "React",
    description: "Frontend development with React",
    color: "bg-yellow-500",
    icon: "/js.png",
    category: "Frontend",
    difficulty: "Beginner",
    type: "Community",
    createdAt: new Date("2023-05-12"),
    updatedAt: new Date("2023-06-12"),
    popularity: 89,
  },
];

type SortOption = "lastMade" | "lastUpdated" | "mostPopular";
type FilterOption = "Official" | "Community" | "AI Generated";

export default function CoursesPage() {
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption | null>(null);
  const [filters, setFilters] = useState<FilterOption[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState<
    ("Beginner" | "Intermediate" | "Advanced")[]
  >([]);

  const [newCourse, setNewCourse] = useState({
    name: "",
    description: "",
    category: "",
    difficulty: "Beginner" as const,
    icon: "/placeholder.png",
    color: "bg-gray-500",
    type: "Community" as const,
  });

  const handleCreateCourse = () => {
    const courseToAdd: Course = {
      ...newCourse,
      id: courses.length + 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      popularity: Math.floor(Math.random() * 50) + 50,
    };
    setCourses([...courses, courseToAdd]);
  };

  const toggleFilter = (filter: FilterOption) => {
    if (filters.includes(filter)) {
      setFilters(filters.filter((f) => f !== filter));
    } else {
      setFilters([...filters, filter]);
    }
  };

  const toggleDifficulty = (
    difficulty: "Beginner" | "Intermediate" | "Advanced",
  ) => {
    if (difficultyFilter.includes(difficulty)) {
      setDifficultyFilter(difficultyFilter.filter((d) => d !== difficulty));
    } else {
      setDifficultyFilter([...difficultyFilter, difficulty]);
    }
  };

  const clearFilters = () => {
    setSortBy(null);
    setFilters([]);
    setDifficultyFilter([]);
  };

  const filteredCourses = courses
    .filter((course) => {
      const matchesSearch =
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        filters.length === 0 || filters.includes(course.type!);

      const matchesDifficulty =
        difficultyFilter.length === 0 ||
        difficultyFilter.includes(course.difficulty);

      return matchesSearch && matchesType && matchesDifficulty;
    })
    .sort((a, b) => {
      if (sortBy === "lastMade") {
        return (
          new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
        );
      } else if (sortBy === "lastUpdated") {
        return (
          new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime()
        );
      } else if (sortBy === "mostPopular") {
        return (b.popularity || 0) - (a.popularity || 0);
      }
      return 0;
    });

  const hasFilters =
    sortBy || filters.length > 0 || difficultyFilter.length > 0;

  return (
    <div className="min-h-screen bg-black text-[#919191] flex flex-col pt-24">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search for gyfts"
                className="bg-black border-[#535353] text-white placeholder-[#919191]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-black text-white border-[#535353] "
                  >
                    <Plus className="mr-2" /> Create Gyft
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-black border-[#535353]">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-white">
                      Create New Gyft
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-[#919191]">
                      Create a new learning path to share with the community.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <div className="space-y-4">
                    <Input
                      placeholder="Course Name"
                      className="bg-black border-[#535353] text-white"
                      value={newCourse.name}
                      onChange={(e) =>
                        setNewCourse({ ...newCourse, name: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Category"
                      className="bg-black border-[#535353] text-white"
                      value={newCourse.category}
                      onChange={(e) =>
                        setNewCourse({ ...newCourse, category: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Description"
                      className="bg-black border-[#535353] text-white"
                      value={newCourse.description}
                      onChange={(e) =>
                        setNewCourse({
                          ...newCourse,
                          description: e.target.value,
                        })
                      }
                    />
                    <Select
                      value={newCourse.difficulty}
                      onValueChange={(value: any) =>
                        setNewCourse({
                          ...newCourse,
                          difficulty: value,
                        })
                      }
                    >
                      <SelectTrigger className="bg-black border-[#535353] text-white">
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-[#535353]">
                        <SelectItem value="Beginner" className="text-white ">
                          Beginner
                        </SelectItem>
                        <SelectItem
                          value="Intermediate"
                          className="text-white "
                        >
                          Intermediate
                        </SelectItem>
                        <SelectItem value="Advanced" className="text-white ">
                          Advanced
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={newCourse.type}
                      onValueChange={(value: any) =>
                        setNewCourse({
                          ...newCourse,
                          type: value,
                        })
                      }
                    >
                      <SelectTrigger className="bg-black border-[#535353] text-white">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-[#535353]">
                        <SelectItem value="Official" className="text-white ">
                          Official
                        </SelectItem>
                        <SelectItem value="Community" className="text-white ">
                          Community
                        </SelectItem>
                        <SelectItem
                          value="AI Generated"
                          className="text-white "
                        >
                          AI Generated
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="bg-black text-white border-[#535353] ">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-white text-black hover:bg-gray-200"
                      onClick={handleCreateCourse}
                    >
                      Create
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Button
                variant="outline"
                className="bg-black text-white border-[#535353] "
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <SlidersHorizontal className="mr-2" /> Filter
                {hasFilters && (
                  <span className="ml-2 bg-[#535353] px-2 py-0.5 rounded-full text-xs">
                    {[
                      sortBy ? 1 : 0,
                      filters.length,
                      difficultyFilter.length,
                    ].reduce((a, b) => a + b, 0)}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {hasFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {sortBy && (
                <div className="flex items-center bg-[#535353] text-white rounded-full px-3 py-1 text-sm">
                  <span>
                    Sorted by:{" "}
                    {sortBy === "lastMade"
                      ? "Last Made"
                      : sortBy === "lastUpdated"
                        ? "Last Updated"
                        : "Most Popular"}
                  </span>
                  <button
                    onClick={() => setSortBy(null)}
                    className="ml-2 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              {filters.map((filter) => (
                <div
                  key={filter}
                  className="flex items-center bg-[#535353] text-white rounded-full px-3 py-1 text-sm"
                >
                  <span>{filter}</span>
                  <button
                    onClick={() => toggleFilter(filter)}
                    className="ml-2 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {difficultyFilter.map((difficulty) => (
                <div
                  key={difficulty}
                  className="flex items-center bg-[#535353] text-white rounded-full px-3 py-1 text-sm"
                >
                  <span>{difficulty}</span>
                  <button
                    onClick={() => toggleDifficulty(difficulty)}
                    className="ml-2 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={clearFilters}
                className="text-sm text-[#919191] ml-2 cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              filterOpen ? "max-h-96" : "max-h-0"
            }`}
          >
            <div className="border border-[#535353] rounded-lg p-4 text-sm mt-2">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[#919191]">Sort by</span>
                  <div className="flex gap-2">
                    <Button
                      variant={sortBy === "lastMade" ? "default" : "ghost"}
                      size="sm"
                      className={`${
                        sortBy === "lastMade"
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => setSortBy("lastMade")}
                    >
                      Last Made
                    </Button>
                    <Button
                      variant={sortBy === "lastUpdated" ? "default" : "ghost"}
                      size="sm"
                      className={`${
                        sortBy === "lastUpdated"
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => setSortBy("lastUpdated")}
                    >
                      Last Updated
                    </Button>
                    <Button
                      variant={sortBy === "mostPopular" ? "default" : "ghost"}
                      size="sm"
                      className={`${
                        sortBy === "mostPopular"
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => setSortBy("mostPopular")}
                    >
                      Most Popular
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[#919191]">Difficulty</span>
                  <div className="flex gap-2">
                    <Button
                      variant={
                        difficultyFilter.includes("Beginner")
                          ? "default"
                          : "ghost"
                      }
                      size="sm"
                      className={`${
                        difficultyFilter.includes("Beginner")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleDifficulty("Beginner")}
                    >
                      Beginner
                    </Button>
                    <Button
                      variant={
                        difficultyFilter.includes("Intermediate")
                          ? "default"
                          : "ghost"
                      }
                      size="sm"
                      className={`${
                        difficultyFilter.includes("Intermediate")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleDifficulty("Intermediate")}
                    >
                      Intermediate
                    </Button>
                    <Button
                      variant={
                        difficultyFilter.includes("Advanced")
                          ? "default"
                          : "ghost"
                      }
                      size="sm"
                      className={`${
                        difficultyFilter.includes("Advanced")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleDifficulty("Advanced")}
                    >
                      Advanced
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[#919191]">Filter by</span>
                  <div className="flex gap-2">
                    <Button
                      variant={
                        filters.includes("Official") ? "default" : "ghost"
                      }
                      size="sm"
                      className={`${
                        filters.includes("Official")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleFilter("Official")}
                    >
                      Official
                    </Button>
                    <Button
                      variant={
                        filters.includes("Community") ? "default" : "ghost"
                      }
                      size="sm"
                      className={`${
                        filters.includes("Community")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleFilter("Community")}
                    >
                      Community
                    </Button>
                    <Button
                      variant={
                        filters.includes("AI Generated") ? "default" : "ghost"
                      }
                      size="sm"
                      className={`${
                        filters.includes("AI Generated")
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-[#919191]   border border-[#535353]"
                      }`}
                      onClick={() => toggleFilter("AI Generated")}
                    >
                      AI Generated
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div
                key={course.id}
                className="border border-[#535353] rounded-lg p-6 bg-black  transition-colors text-white"
              >
                <div className="flex items-center mb-4">
                  {course.icon && (
                    <img src={course.icon} className="w-12 h-12 mr-4" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {course.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-white">{course.category}</p>
                      <span className="text-xs px-2 py-0.5 bg-[#535353] rounded-full">
                        {course.type}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-white text-sm leading-relaxed mb-4">
                  {course.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 bg-[#535353] rounded-full">
                      {course.difficulty}
                    </span>
                    <span className="text-xs text-white">
                      {course.popularity}% liked
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-black text-white border-[#535353]"
                  >
                    Enroll
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-xl text-white mb-2">No courses found</h3>
              <p className="text-[#919191]">
                Try adjusting your search or filters
              </p>
              <Button
                variant="ghost"
                className="text-white mt-4 "
                onClick={clearFilters}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>

        {filteredCourses.length > 0 && (
          <div className="text-center">
            <Button
              variant="outline"
              className="bg-black text-white border-[#535353]  px-8"
            >
              Load More
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
