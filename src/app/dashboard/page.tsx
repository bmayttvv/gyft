"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Settings, Globe, Lock, Trash2 } from "lucide-react";
import Link from "next/link";
import { CourseData } from "@/types/auth";
import { useToast } from "@/components/ui/toast";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { addToast } = useToast();
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [newCourseTopic, setNewCourseTopic] = useState("");

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
      return;
    }
    
    if (status === 'authenticated') {
      fetchCourses();
    }
  }, [status, router]);

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses');
      if (response.ok) {
        const coursesData = await response.json();
        setCourses(coursesData);
      } else {
        console.error('Failed to fetch courses');
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTopic.trim() || generating) return;

    setGenerating(true);
    try {
      const response = await fetch('/api/courses/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic: newCourseTopic }),
      });

      if (response.ok) {
        const result = await response.json();
        setNewCourseTopic("");
        await fetchCourses(); // Refresh courses list
        addToast("Course generated successfully!", "success");
      } else {
        const error = await response.json();
        console.error('Failed to generate course:', error.error);
        addToast("Failed to generate course", "error");
      }
    } catch (error) {
      console.error('Error generating course:', error);
      addToast("Error generating course", "error");
    } finally {
      setGenerating(false);
    }
  };

  const toggleCourseVisibility = async (courseId: string, currentlyPublic: boolean) => {
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_public: !currentlyPublic }),
      });

      if (response.ok) {
        await fetchCourses(); // Refresh courses list
        addToast(`Course ${!currentlyPublic ? 'made public' : 'made private'}`, "success");
      } else {
        addToast("Failed to update course visibility", "error");
      }
    } catch (error) {
      console.error('Error updating course visibility:', error);
      addToast("Error updating course visibility", "error");
    }
  };

  const deleteCourse = async (courseId: string) => {
    if (!confirm("Are you sure you want to delete this course? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchCourses(); // Refresh courses list
        addToast("Course deleted successfully", "success");
      } else {
        addToast("Failed to delete course", "error");
      }
    } catch (error) {
      console.error('Error deleting course:', error);
      addToast("Error deleting course", "error");
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-black text-[#919191] flex flex-col pt-24">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold mb-8 text-white">Dashboard</h1>

        {/* Course Generation Form */}
        <form onSubmit={generateCourse} className="mb-8">
          <div className="max-w-lg space-y-4">
            <Input
              type="text"
              placeholder="Enter course topic (e.g., 'Python for beginners')"
              value={newCourseTopic}
              onChange={(e) => setNewCourseTopic(e.target.value)}
              className="bg-black border-[#535353] text-white placeholder-[#919191]"
              disabled={generating}
            />
            <Button
              type="submit"
              disabled={generating || !newCourseTopic.trim()}
              className="bg-white text-black hover:bg-gray-200"
            >
              {generating ? "Generating..." : "Generate Course"}
            </Button>
          </div>
        </form>

        {/* User's Courses */}
        {courses.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mb-6 text-white">Your Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {courses.map((course) => {
                const isOwnCourse = course.user_id === session?.user?.id;
                const isInstalledCourse = course.original_course_id && !isOwnCourse;
                
                return (
                  <div 
                    key={course._id} 
                    onClick={() => router.push(`/course/${course._id}`)}
                    className="border border-[#535353] rounded-lg p-6 bg-black text-white hover:border-white transition-colors cursor-pointer relative"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 mr-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {course.title.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{course.title}</h3>
                          {isInstalledCourse && (
                            <p className="text-xs text-[#919191] mt-1">
                              by {course.original_author || course.author_name || 'Unknown Author'}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      {/* Only show settings for own courses */}
                      {isOwnCourse && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-[#919191] hover:text-white"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-black border-[#535353]">
                            <DropdownMenuItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                course._id && toggleCourseVisibility(course._id, course.is_public || false);
                              }}
                              className="text-white hover:bg-gray-900"
                            >
                              {course.is_public ? (
                                <>
                                  <Lock className="mr-2 h-4 w-4" />
                                  Make Private
                                </>
                              ) : (
                                <>
                                  <Globe className="mr-2 h-4 w-4" />
                                  Make Public
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={(e) => {
                                e.stopPropagation();
                                course._id && deleteCourse(course._id);
                              }}
                              className="text-red-400 hover:bg-gray-900"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Course
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    
                    <p className="text-white text-sm mb-4 leading-relaxed line-clamp-3">
                      {course.description || course.topic}
                    </p>
                    
                    <div className="flex justify-between items-center text-sm text-[#919191]">
                      <span>{course.language}</span>
                      <div className="flex items-center gap-2">
                        <span>{course.chapters?.length || 0} chapters</span>
                        {isInstalledCourse ? (
                          <span className="px-2 py-1 bg-orange-600 text-white text-xs rounded">Installed</span>
                        ) : course.is_public ? (
                          <span className="px-2 py-1 bg-green-600 text-white text-xs rounded">Public</span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-600 text-white text-xs rounded">Private</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Empty State */}
        {courses.length === 0 && !loading && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4 text-white">No courses yet</h2>
            <p className="text-[#919191] mb-6">
              Generate your first course using the form above!
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Explore</h2>
          <Link href="/gyfts">
            <Button
              variant="ghost"
              size="sm"
              className="text-[#919191] border border-[#535353] hover:border-white hover:text-white"
            >
              Find more Gyfts
            </Button>
          </Link>
        </div>

        {/* Suggested Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Web Development", "Machine Learning", "Data Science", "Mobile Development"].map((topic) => (
            <div
              key={topic}
              onClick={() => setNewCourseTopic(topic)}
              className="border border-[#535353] rounded-lg p-6 bg-black hover:border-white transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 mr-4 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                  {topic.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-white">{topic}</h3>
              </div>
              <p className="text-[#919191] text-sm leading-relaxed mt-2">
                Click to generate a course on {topic.toLowerCase()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}