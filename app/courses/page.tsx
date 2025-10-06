"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Clock, Users, Star, Search, ChevronLeft, ChevronRight } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "UI/UX Design Fundamentals",
    mentor: "Sarah Johnson",
    duration: "2 weeks",
    students: 1250,
    rating: 4.8,
    category: "Design",
    level: "Beginner",
    price: 299000,
    image: "ui ux design course thumbnail",
    description: "Master the fundamentals of user interface and user experience design with hands-on projects.",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    mentor: "Michael Chen",
    duration: "2 weeks",
    students: 2100,
    rating: 4.9,
    category: "Development",
    level: "Intermediate",
    price: 399000,
    image: "web development coding screen",
    description: "Build complete web applications from frontend to backend using modern technologies.",
  },
  {
    id: 3,
    title: "Digital Marketing Strategy",
    mentor: "Amanda Lee",
    duration: "1 week",
    students: 890,
    rating: 4.7,
    category: "Business",
    level: "Beginner",
    price: 249000,
    image: "digital marketing analytics dashboard",
    description: "Learn effective digital marketing strategies to grow your business online.",
  },
  {
    id: 4,
    title: "Mobile App Development",
    mentor: "David Kumar",
    duration: "2 weeks",
    students: 1560,
    rating: 4.8,
    category: "Development",
    level: "Intermediate",
    price: 399000,
    image: "mobile app development interface",
    description: "Create native mobile applications for iOS and Android platforms.",
  },
  {
    id: 5,
    title: "Data Analytics with Python",
    mentor: "Lisa Wang",
    duration: "2 weeks",
    students: 1780,
    rating: 4.9,
    category: "Data Science",
    level: "Intermediate",
    price: 349000,
    image: "data analytics python code",
    description: "Analyze and visualize data using Python libraries like Pandas and Matplotlib.",
  },
  {
    id: 6,
    title: "Content Creation & Video Editing",
    mentor: "Ryan Martinez",
    duration: "1 week",
    students: 950,
    rating: 4.6,
    category: "Creative",
    level: "Beginner",
    price: 249000,
    image: "video editing software timeline",
    description: "Create engaging video content and master professional editing techniques.",
  },
  {
    id: 7,
    title: "React & Next.js Mastery",
    mentor: "Alex Thompson",
    duration: "2 weeks",
    students: 1890,
    rating: 4.9,
    category: "Development",
    level: "Advanced",
    price: 449000,
    image: "react nextjs code editor",
    description: "Build modern web applications with React and Next.js framework.",
  },
  {
    id: 8,
    title: "Graphic Design Essentials",
    mentor: "Emma Wilson",
    duration: "1 week",
    students: 1120,
    rating: 4.7,
    category: "Design",
    level: "Beginner",
    price: 279000,
    image: "graphic design tools interface",
    description: "Learn essential graphic design principles and tools for creating stunning visuals.",
  },
  {
    id: 9,
    title: "Product Management Basics",
    mentor: "James Park",
    duration: "2 weeks",
    students: 780,
    rating: 4.8,
    category: "Business",
    level: "Beginner",
    price: 329000,
    image: "product management roadmap",
    description: "Understand product lifecycle and learn to manage products from concept to launch.",
  },
  {
    id: 10,
    title: "Machine Learning Fundamentals",
    mentor: "Dr. Priya Sharma",
    duration: "2 weeks",
    students: 1650,
    rating: 4.9,
    category: "Data Science",
    level: "Intermediate",
    price: 399000,
    image: "machine learning algorithms visualization",
    description: "Introduction to machine learning algorithms and practical applications.",
  },
  {
    id: 11,
    title: "Social Media Marketing",
    mentor: "Carlos Rodriguez",
    duration: "1 week",
    students: 1340,
    rating: 4.6,
    category: "Business",
    level: "Beginner",
    price: 249000,
    image: "social media marketing dashboard",
    description: "Master social media platforms to build brand awareness and engagement.",
  },
  {
    id: 12,
    title: "Cloud Computing with AWS",
    mentor: "Jennifer Kim",
    duration: "2 weeks",
    students: 980,
    rating: 4.8,
    category: "Development",
    level: "Advanced",
    price: 449000,
    image: "aws cloud infrastructure diagram",
    description: "Deploy and manage applications on Amazon Web Services cloud platform.",
  },
]

const ITEMS_PER_PAGE = 9

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedDurations, setSelectedDurations] = useState<string[]>([])
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 500000])
  const [currentPage, setCurrentPage] = useState(1)

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(course.category)
    const matchesDuration = selectedDurations.length === 0 || selectedDurations.includes(course.duration)
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level)
    const matchesPrice = course.price >= priceRange[0] && course.price <= priceRange[1]
    return matchesSearch && matchesCategory && matchesDuration && matchesLevel && matchesPrice
  })

  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedCourses = filteredCourses.slice(startIndex, endIndex)

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
    setCurrentPage(1)
  }

  const toggleDuration = (duration: string) => {
    setSelectedDurations((prev) => (prev.includes(duration) ? prev.filter((d) => d !== duration) : [...prev, duration]))
    setCurrentPage(1)
  }

  const toggleLevel = (level: string) => {
    setSelectedLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]))
    setCurrentPage(1)
  }

  const clearAllFilters = () => {
    setSearchQuery("")
    setSelectedCategories([])
    setSelectedDurations([])
    setSelectedLevels([])
    setPriceRange([0, 500000])
    setCurrentPage(1)
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold tracking-tight mb-4 md:text-5xl">Explore Our Courses</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover industry-relevant courses designed to help you gain practical skills in just 1-2 weeks
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="border-b bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-32">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Filters</h2>
                  <Button variant="ghost" size="sm" onClick={clearAllFilters} className="h-auto p-0 text-primary">
                    Clear All
                  </Button>
                </div>

                {/* Category Filter */}
                <div className="mb-8">
                  <h3 className="font-medium mb-4">Category</h3>
                  <div className="space-y-3">
                    {["Design", "Development", "Business", "Data Science", "Creative"].map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category}`}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <Label htmlFor={`category-${category}`} className="text-sm font-normal cursor-pointer">
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration Filter */}
                <div className="mb-8">
                  <h3 className="font-medium mb-4">Duration</h3>
                  <div className="space-y-3">
                    {["1 week", "2 weeks"].map((duration) => (
                      <div key={duration} className="flex items-center space-x-2">
                        <Checkbox
                          id={`duration-${duration}`}
                          checked={selectedDurations.includes(duration)}
                          onCheckedChange={() => toggleDuration(duration)}
                        />
                        <Label htmlFor={`duration-${duration}`} className="text-sm font-normal cursor-pointer">
                          {duration}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Difficulty Filter */}
                <div className="mb-8">
                  <h3 className="font-medium mb-4">Difficulty</h3>
                  <div className="space-y-3">
                    {["Beginner", "Intermediate", "Advanced"].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox
                          id={`level-${level}`}
                          checked={selectedLevels.includes(level)}
                          onCheckedChange={() => toggleLevel(level)}
                        />
                        <Label htmlFor={`level-${level}`} className="text-sm font-normal cursor-pointer">
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-medium mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <Slider
                      min={0}
                      max={500000}
                      step={50000}
                      value={priceRange}
                      onValueChange={setPriceRange}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Rp {priceRange[0].toLocaleString()}</span>
                      <span>Rp {priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredCourses.length)} of {filteredCourses.length}{" "}
                  courses
                </p>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No courses found matching your criteria</p>
                  <Button variant="outline" className="mt-4 bg-transparent" onClick={clearAllFilters}>
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {paginatedCourses.map((course) => (
                      <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                        <div className="aspect-video overflow-hidden relative">
                          <img
                            src={`/.jpg?height=300&width=400&query=${course.image}`}
                            alt={course.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                            <p className="text-white text-sm text-center">{course.description}</p>
                          </div>
                        </div>
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary">{course.category}</Badge>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-primary text-primary" />
                              <span className="text-sm font-medium">{course.rating}</span>
                            </div>
                          </div>
                          <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                          <CardDescription>by {course.mentor}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {course.students.toLocaleString()}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-lg font-bold text-primary">Rp {course.price.toLocaleString()}</p>
                            <Badge variant="outline">{course.level}</Badge>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Link href={`/courses/${course.id}`} className="w-full">
                            <Button className="w-full">View Details</Button>
                          </Link>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="icon"
                            onClick={() => setCurrentPage(page)}
                            className="w-10"
                          >
                            {page}
                          </Button>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
