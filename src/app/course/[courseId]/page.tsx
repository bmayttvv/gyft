'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Section {
  t: string; // title
  c: string; // content
}

interface Chapter {
  n: string; // name
  d: string; // description
  s: Section[]; // sections
}

interface Course {
  _id: string;
  title: string;
  description: string;
  language: string;
  chapters: Chapter[];
  topic: string;
  created_at: string;
  user_id: string;
  original_course_id?: string;
  original_author?: string;
  author_name?: string;
}

export default function CoursePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;
  
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    } else if (status === 'authenticated' && courseId) {
      fetchCourse();
    }
  }, [status, router, courseId]);

  const fetchCourse = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/courses/${courseId}`);
      if (response.ok) {
        const data = await response.json();
        setCourse(data);
        // Open first chapter by default
        setExpandedChapters({ 0: true });
      } else if (response.status === 404) {
        setError('Course not found');
      } else {
        setError('Failed to load course');
      }
    } catch (error) {
      setError('Error loading course');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChapter = (index: number) => {
    setExpandedChapters(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-black py-8 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black border border-[#535353] rounded-lg p-8 text-center">
            <h1 className="text-2xl font-bold text-red-500 mb-4">Error</h1>
            <p className="text-[#919191] mb-6">{error || 'Course not found'}</p>
            <Link href="/dashboard">
              <Button className="bg-white text-black hover:bg-gray-200">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="inline-block mb-6">
          <Button variant="outline" size="sm" className="bg-black text-white border-[#535353] hover:bg-gray-900">
            ← Back to Dashboard
          </Button>
        </Link>

        {/* Course Header */}
        <div className="bg-black border border-[#535353] rounded-lg p-8 mb-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <span className="inline-block bg-blue-500 text-white text-xs font-medium px-3 py-1 rounded-full uppercase">
                {course.language || 'General'}
              </span>
              {course.original_course_id && (
                <span className="inline-block bg-orange-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                  Installed Course
                </span>
              )}
            </div>
            <span className="text-sm text-[#919191]">
              Created {formatDate(course.created_at)}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-4">{course.title}</h1>
          
          {course.original_course_id && course.original_author && (
            <div className="mb-4 p-3 bg-gray-900 rounded-lg border-l-4 border-orange-500">
              <p className="text-sm text-orange-400 font-medium">
                Original author: {course.original_author}
              </p>
            </div>
          )}
          
          <div className="text-[#919191] leading-relaxed">
            {course.description}
          </div>
        </div>

        {/* Course Content */}
        <div className="bg-black border border-[#535353] rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Course Content</h2>
          
          {course.chapters && course.chapters.length > 0 ? (
            <div className="space-y-4">
              {course.chapters.map((chapter, index) => (
                <div key={index} className="border border-[#535353] rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleChapter(index)}
                    className="w-full px-6 py-4 bg-black hover:bg-gray-900 flex items-center justify-between text-left transition-colors border-b border-[#535353]"
                  >
                    <h3 className="text-lg font-semibold text-white">{chapter.n}</h3>
                    {expandedChapters[index] ? (
                      <ChevronUp className="h-5 w-5 text-[#919191]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#919191]" />
                    )}
                  </button>
                  
                  {expandedChapters[index] && (
                    <div className="p-6">
                      <div className="bg-gray-900 p-4 rounded-lg mb-6">
                        <p className="text-[#919191] leading-relaxed">{chapter.d}</p>
                      </div>
                      
                      {chapter.s && chapter.s.length > 0 && (
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-4">Sections:</h4>
                          <div className="space-y-4">
                            {chapter.s.map((section, sectionIndex) => (
                              <div key={sectionIndex} onClick={() => {
                                window.location.href = `/course/${courseId}/text`;
                              }} className="bg-gray-900 border border-[#535353] rounded-lg p-4">
                                <h5 className="font-semibold text-white mb-2">{section.t}</h5>
                                <div className="text-[#919191] leading-relaxed whitespace-pre-wrap">
                                  {section.c}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-[#919191] mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-[#919191]">No course content available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
