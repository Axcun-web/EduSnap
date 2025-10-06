"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  BookOpen,
  Clock,
  Award,
  PlayCircle,
  CheckCircle2,
  Users,
  Star,
  Settings,
  LogOut,
  LayoutDashboard,
  UserCircle,
  MessageSquare,
  TrendingUp,
  DollarSign,
  FileText,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const userData = {
  name: "Ahmad Rizki",
  email: "ahmad.rizki@student.ac.id",
  avatar: "indonesian male student",
  joinedDate: "January 2025",
}

// Student data
const studentData = {
  coursesEnrolled: 5,
  coursesCompleted: 2,
  totalLearningHours: 24,
  certificates: 2,
}

const enrolledCourses = [
  {
    id: 1,
    title: "UI/UX Design Fundamentals",
    mentor: "Sarah Johnson",
    progress: 75,
    thumbnail: "ui ux design course",
    nextLesson: "Prototyping in Figma",
    timeLeft: "3 days left",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    mentor: "Michael Chen",
    progress: 45,
    thumbnail: "web development",
    nextLesson: "Building REST APIs",
    timeLeft: "1 week left",
  },
  {
    id: 3,
    title: "Data Analytics with Python",
    mentor: "Lisa Wang",
    progress: 20,
    thumbnail: "python data analytics",
    nextLesson: "Data Visualization",
    timeLeft: "10 days left",
  },
]

const completedCourses = [
  {
    id: 4,
    title: "Digital Marketing Strategy",
    mentor: "Amanda Lee",
    completedDate: "Dec 2024",
    rating: 5,
    thumbnail: "digital marketing",
  },
  {
    id: 5,
    title: "Graphic Design Essentials",
    mentor: "Emma Wilson",
    completedDate: "Nov 2024",
    rating: 4,
    thumbnail: "graphic design",
  },
]

const recommendedCourses = [
  {
    id: 6,
    title: "Advanced React Patterns",
    mentor: "John Doe",
    thumbnail: "react programming",
    students: 1234,
    rating: 4.8,
  },
  {
    id: 7,
    title: "Mobile App Design",
    mentor: "Jane Smith",
    thumbnail: "mobile app design",
    students: 892,
    rating: 4.9,
  },
  {
    id: 8,
    title: "Machine Learning Basics",
    mentor: "David Park",
    thumbnail: "machine learning",
    students: 2156,
    rating: 4.7,
  },
]

// Mentor data
const mentorData = {
  coursesCreated: 8,
  totalStudents: 1247,
  totalRevenue: 45600,
  avgRating: 4.8,
}

const createdCourses = [
  {
    id: 1,
    title: "UI/UX Design Fundamentals",
    thumbnail: "ui ux design course",
    students: 342,
    revenue: 12800,
    rating: 4.9,
    status: "active",
  },
  {
    id: 2,
    title: "Advanced Figma Techniques",
    thumbnail: "figma design",
    students: 218,
    revenue: 8900,
    rating: 4.7,
    status: "active",
  },
  {
    id: 3,
    title: "Design Systems Masterclass",
    thumbnail: "design systems",
    students: 156,
    revenue: 6200,
    rating: 4.8,
    status: "draft",
  },
]

const recentEnrollments = [
  {
    student: "Maria Garcia",
    course: "UI/UX Design Fundamentals",
    enrolledDate: "2 hours ago",
    avatar: "female student",
  },
  {
    student: "James Wilson",
    course: "Advanced Figma Techniques",
    enrolledDate: "5 hours ago",
    avatar: "male student",
  },
  {
    student: "Aisha Rahman",
    course: "UI/UX Design Fundamentals",
    enrolledDate: "1 day ago",
    avatar: "female student with hijab",
  },
]

const feedbackData = [
  {
    student: "Sarah Thompson",
    course: "UI/UX Design Fundamentals",
    rating: 5,
    comment: "Excellent course! The instructor explains concepts clearly and provides practical examples.",
    date: "2 days ago",
    avatar: "female student",
  },
  {
    student: "Michael Brown",
    course: "Advanced Figma Techniques",
    rating: 5,
    comment: "Best Figma course I've taken. Learned so many advanced techniques!",
    date: "3 days ago",
    avatar: "male student",
  },
  {
    student: "Emily Chen",
    course: "UI/UX Design Fundamentals",
    rating: 4,
    comment: "Great content overall. Would love more real-world project examples.",
    date: "5 days ago",
    avatar: "asian female student",
  },
]

export default function DashboardPage() {
  const [role, setRole] = useState<"student" | "mentor">("student")
  const [activePage, setActivePage] = useState("dashboard")

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      {/* Dashboard Header */}
      <div className="border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={`/.jpg?height=48&width=48&query=${userData.avatar}`} />
                <AvatarFallback>{userData.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">Welcome back, {userData.name.split(" ")[0]}!</h1>
                <p className="text-sm text-muted-foreground">
                  {role === "student" ? "Continue your learning journey" : "Manage your courses and students"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Tabs value={role} onValueChange={(value) => setRole(value as "student" | "mentor")}>
                <TabsList>
                  <TabsTrigger value="student">Student</TabsTrigger>
                  <TabsTrigger value="mentor">Mentor</TabsTrigger>
                </TabsList>
              </Tabs>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Award className="mr-2 h-4 w-4" />
                    Certificates
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <aside className="w-64 flex-shrink-0">
            <Card>
              <CardContent className="p-4">
                <nav className="space-y-1">
                  {role === "student" ? (
                    <>
                      <Button
                        variant={activePage === "dashboard" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("dashboard")}
                      >
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Button>
                      <Button
                        variant={activePage === "my-courses" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("my-courses")}
                      >
                        <BookOpen className="mr-2 h-4 w-4" />
                        My Courses
                      </Button>
                      <Button
                        variant={activePage === "certificates" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("certificates")}
                      >
                        <Award className="mr-2 h-4 w-4" />
                        Certificates
                      </Button>
                      <Button
                        variant={activePage === "profile" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("profile")}
                      >
                        <UserCircle className="mr-2 h-4 w-4" />
                        Profile
                      </Button>
                      <Button
                        variant={activePage === "settings" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("settings")}
                      >
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant={activePage === "dashboard" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("dashboard")}
                      >
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Button>
                      <Button
                        variant={activePage === "my-courses" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("my-courses")}
                      >
                        <BookOpen className="mr-2 h-4 w-4" />
                        My Courses
                      </Button>
                      <Button
                        variant={activePage === "enrollments" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("enrollments")}
                      >
                        <Users className="mr-2 h-4 w-4" />
                        Enrollments
                      </Button>
                      <Button
                        variant={activePage === "feedback" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("feedback")}
                      >
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Feedback
                      </Button>
                      <Button
                        variant={activePage === "settings" ? "secondary" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setActivePage("settings")}
                      >
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Button>
                    </>
                  )}
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 space-y-6">
            {role === "student" ? (
              <>
                {/* Student Dashboard */}
                {activePage === "dashboard" && (
                  <>
                    {/* Stats Cards */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{studentData.coursesEnrolled}</div>
                          <p className="text-xs text-muted-foreground">Active learning paths</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Completed</CardTitle>
                          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{studentData.coursesCompleted}</div>
                          <p className="text-xs text-muted-foreground">Courses finished</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Learning Hours</CardTitle>
                          <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{studentData.totalLearningHours}h</div>
                          <p className="text-xs text-muted-foreground">Total time invested</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Certificates</CardTitle>
                          <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{studentData.certificates}</div>
                          <p className="text-xs text-muted-foreground">Earned achievements</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Enrolled Courses with Progress */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Enrolled Courses</CardTitle>
                        <CardDescription>Continue your learning journey</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {enrolledCourses.map((course) => (
                          <div
                            key={course.id}
                            className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                          >
                            <div className="aspect-video w-32 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={`/.jpg?height=80&width=120&query=${course.thumbnail}`}
                                alt={course.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold mb-1 truncate">{course.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2">by {course.mentor}</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">Progress</span>
                                  <span className="font-medium">{course.progress}%</span>
                                </div>
                                <Progress value={course.progress} className="h-2" />
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <PlayCircle className="h-4 w-4" />
                                  <span>{course.nextLesson}</span>
                                </div>
                                <Badge variant="outline">{course.timeLeft}</Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Certificates Section */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Certificates</CardTitle>
                        <CardDescription>Your earned achievements</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                          {completedCourses.map((course) => (
                            <div key={course.id} className="flex gap-4 p-4 rounded-lg border">
                              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                                <Award className="h-6 w-6 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold truncate">{course.title}</h3>
                                <p className="text-sm text-muted-foreground">Completed {course.completedDate}</p>
                                <div className="flex items-center gap-1 mt-2">
                                  <Star className="h-4 w-4 fill-primary text-primary" />
                                  <span className="text-sm font-medium">{course.rating}.0</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Recommended Courses */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Recommended Courses</CardTitle>
                        <CardDescription>Based on your learning interests</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                          {recommendedCourses.map((course) => (
                            <Card key={course.id} className="overflow-hidden">
                              <div className="aspect-video overflow-hidden">
                                <img
                                  src={`/.jpg?height=200&width=300&query=${course.thumbnail}`}
                                  alt={course.title}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <CardHeader>
                                <CardTitle className="text-base">{course.title}</CardTitle>
                                <CardDescription>by {course.mentor}</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{course.students}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-primary text-primary" />
                                    <span className="font-medium">{course.rating}</span>
                                  </div>
                                </div>
                                <Button className="w-full" size="sm">
                                  Enroll Now
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {/* Student My Courses Page */}
                {activePage === "my-courses" && (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle>In Progress</CardTitle>
                        <CardDescription>Courses you're currently taking</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {enrolledCourses.map((course) => (
                            <Card key={course.id} className="overflow-hidden">
                              <div className="aspect-video overflow-hidden">
                                <img
                                  src={`/.jpg?height=200&width=300&query=${course.thumbnail}`}
                                  alt={course.title}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <CardHeader>
                                <CardTitle className="text-lg">{course.title}</CardTitle>
                                <CardDescription>by {course.mentor}</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Progress</span>
                                    <span className="font-medium">{course.progress}%</span>
                                  </div>
                                  <Progress value={course.progress} className="h-2" />
                                </div>
                                <Button className="w-full">
                                  <PlayCircle className="mr-2 h-4 w-4" />
                                  Continue Learning
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Completed Courses</CardTitle>
                        <CardDescription>Courses you've finished</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {completedCourses.map((course) => (
                            <Card key={course.id} className="overflow-hidden">
                              <div className="aspect-video overflow-hidden relative">
                                <img
                                  src={`/.jpg?height=200&width=300&query=${course.thumbnail}`}
                                  alt={course.title}
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute top-2 right-2">
                                  <Badge className="bg-green-500">
                                    <CheckCircle2 className="mr-1 h-3 w-3" />
                                    Completed
                                  </Badge>
                                </div>
                              </div>
                              <CardHeader>
                                <CardTitle className="text-lg">{course.title}</CardTitle>
                                <CardDescription>by {course.mentor}</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">Completed {course.completedDate}</span>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-primary text-primary" />
                                    <span className="font-medium">{course.rating}</span>
                                  </div>
                                </div>
                                <Button variant="outline" className="w-full bg-transparent">
                                  <Award className="mr-2 h-4 w-4" />
                                  View Certificate
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {/* Student Certificates Page */}
                {activePage === "certificates" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Certificates</CardTitle>
                      <CardDescription>Download and share your achievements</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2">
                        {completedCourses.map((course) => (
                          <Card key={course.id} className="border-2">
                            <CardHeader>
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <CardTitle className="text-lg mb-2">{course.title}</CardTitle>
                                  <CardDescription>Completed {course.completedDate}</CardDescription>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                  <Award className="h-6 w-6 text-primary" />
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="p-4 rounded-lg bg-muted/50 border-2 border-dashed">
                                <p className="text-sm text-center text-muted-foreground">Certificate Preview</p>
                                <p className="text-xs text-center text-muted-foreground mt-1">
                                  Awarded to {userData.name}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button className="flex-1">Download</Button>
                                <Button variant="outline" className="flex-1 bg-transparent">
                                  Share
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Student Profile Page */}
                {activePage === "profile" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile</CardTitle>
                      <CardDescription>Manage your personal information</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-6 mb-6">
                        <Avatar className="h-24 w-24">
                          <AvatarImage src={`/.jpg?height=96&width=96&query=${userData.avatar}`} />
                          <AvatarFallback>{userData.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-2xl font-bold">{userData.name}</h2>
                          <p className="text-muted-foreground">{userData.email}</p>
                          <p className="text-sm text-muted-foreground mt-1">Member since {userData.joinedDate}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium">Full Name</label>
                          <input
                            type="text"
                            className="w-full mt-1 px-3 py-2 border rounded-md"
                            defaultValue={userData.name}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Email</label>
                          <input
                            type="email"
                            className="w-full mt-1 px-3 py-2 border rounded-md"
                            defaultValue={userData.email}
                          />
                        </div>
                        <Button>Save Changes</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Student Settings Page */}
                {activePage === "settings" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Settings</CardTitle>
                      <CardDescription>Manage your account preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-muted-foreground">Receive updates about your courses</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Configure
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Privacy Settings</p>
                          <p className="text-sm text-muted-foreground">Control who can see your profile</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Manage
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your account password</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Update
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <>
                {/* Mentor Dashboard */}
                {activePage === "dashboard" && (
                  <>
                    {/* Mentor Stats Cards */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Courses Created</CardTitle>
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{mentorData.coursesCreated}</div>
                          <p className="text-xs text-muted-foreground">Active courses</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                          <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{mentorData.totalStudents}</div>
                          <p className="text-xs text-muted-foreground">Enrolled learners</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">${mentorData.totalRevenue.toLocaleString()}</div>
                          <p className="text-xs text-muted-foreground">Lifetime earnings</p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                          <Star className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{mentorData.avgRating}</div>
                          <p className="text-xs text-muted-foreground">Student feedback</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Created Courses List */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Created Courses</CardTitle>
                        <CardDescription>Manage your course offerings</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {createdCourses.map((course) => (
                          <div
                            key={course.id}
                            className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                          >
                            <div className="aspect-video w-32 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={`/.jpg?height=80&width=120&query=${course.thumbnail}`}
                                alt={course.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="font-semibold truncate">{course.title}</h3>
                                  <Badge
                                    variant={course.status === "active" ? "default" : "secondary"}
                                    className="mt-1"
                                  >
                                    {course.status}
                                  </Badge>
                                </div>
                                <Button variant="outline" size="sm">
                                  Edit
                                </Button>
                              </div>
                              <div className="grid grid-cols-3 gap-4 mt-3">
                                <div>
                                  <p className="text-sm text-muted-foreground">Students</p>
                                  <p className="font-semibold">{course.students}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Revenue</p>
                                  <p className="font-semibold">${course.revenue.toLocaleString()}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Rating</p>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-primary text-primary" />
                                    <span className="font-semibold">{course.rating}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Enrollment Stats */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Enrollment Stats</CardTitle>
                        <CardDescription>Recent student enrollments</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {recentEnrollments.map((enrollment, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 rounded-lg border">
                              <Avatar>
                                <AvatarImage src={`/.jpg?height=40&width=40&query=${enrollment.avatar}`} />
                                <AvatarFallback>{enrollment.student[0]}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{enrollment.student}</p>
                                <p className="text-sm text-muted-foreground truncate">{enrollment.course}</p>
                              </div>
                              <p className="text-sm text-muted-foreground">{enrollment.enrolledDate}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Feedback Cards */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Recent Feedback</CardTitle>
                        <CardDescription>What students are saying</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {feedbackData.map((feedback, index) => (
                            <Card key={index}>
                              <CardContent className="pt-6">
                                <div className="flex items-start gap-4">
                                  <Avatar>
                                    <AvatarImage src={`/.jpg?height=40&width=40&query=${feedback.avatar}`} />
                                    <AvatarFallback>{feedback.student[0]}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                      <p className="font-medium">{feedback.student}</p>
                                      <div className="flex items-center gap-1">
                                        {Array.from({ length: feedback.rating }).map((_, i) => (
                                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                        ))}
                                      </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-2">{feedback.course}</p>
                                    <p className="text-sm">{feedback.comment}</p>
                                    <p className="text-xs text-muted-foreground mt-2">{feedback.date}</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {/* Mentor My Courses Page */}
                {activePage === "my-courses" && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>My Courses</CardTitle>
                          <CardDescription>Manage and edit your courses</CardDescription>
                        </div>
                        <Button>
                          <FileText className="mr-2 h-4 w-4" />
                          Create New Course
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {createdCourses.map((course) => (
                          <Card key={course.id} className="overflow-hidden">
                            <div className="aspect-video overflow-hidden relative">
                              <img
                                src={`/.jpg?height=200&width=300&query=${course.thumbnail}`}
                                alt={course.title}
                                className="h-full w-full object-cover"
                              />
                              <div className="absolute top-2 right-2">
                                <Badge variant={course.status === "active" ? "default" : "secondary"}>
                                  {course.status}
                                </Badge>
                              </div>
                            </div>
                            <CardHeader>
                              <CardTitle className="text-lg">{course.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Students</p>
                                  <p className="font-semibold">{course.students}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Revenue</p>
                                  <p className="font-semibold">${course.revenue.toLocaleString()}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-primary text-primary" />
                                <span className="font-medium">{course.rating}</span>
                                <span className="text-sm text-muted-foreground ml-1">rating</span>
                              </div>
                              <div className="flex gap-2">
                                <Button className="flex-1" size="sm">
                                  Edit
                                </Button>
                                <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                                  <TrendingUp className="mr-2 h-4 w-4" />
                                  Analytics
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Mentor Enrollments Page */}
                {activePage === "enrollments" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Student Enrollments</CardTitle>
                      <CardDescription>Track your student enrollments</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentEnrollments.map((enrollment, index) => (
                          <div key={index} className="flex items-center gap-4 p-4 rounded-lg border">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={`/.jpg?height=48&width=48&query=${enrollment.avatar}`} />
                              <AvatarFallback>{enrollment.student[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold">{enrollment.student}</p>
                              <p className="text-sm text-muted-foreground">{enrollment.course}</p>
                              <p className="text-xs text-muted-foreground mt-1">Enrolled {enrollment.enrolledDate}</p>
                            </div>
                            <Button variant="outline" size="sm">
                              View Progress
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Mentor Feedback Page */}
                {activePage === "feedback" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Student Feedback</CardTitle>
                      <CardDescription>Reviews and ratings from your students</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {feedbackData.map((feedback, index) => (
                          <Card key={index}>
                            <CardContent className="pt-6">
                              <div className="flex items-start gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage src={`/.jpg?height=48&width=48&query=${feedback.avatar}`} />
                                  <AvatarFallback>{feedback.student[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between mb-2">
                                    <div>
                                      <p className="font-semibold">{feedback.student}</p>
                                      <p className="text-sm text-muted-foreground">{feedback.course}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      {Array.from({ length: feedback.rating }).map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                      ))}
                                    </div>
                                  </div>
                                  <p className="text-sm mb-2">{feedback.comment}</p>
                                  <p className="text-xs text-muted-foreground">{feedback.date}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Mentor Settings Page */}
                {activePage === "settings" && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Mentor Settings</CardTitle>
                      <CardDescription>Manage your mentor account preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Payout Settings</p>
                          <p className="text-sm text-muted-foreground">Configure your payment methods</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Configure
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Course Notifications</p>
                          <p className="text-sm text-muted-foreground">Get notified about enrollments and feedback</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Manage
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Mentor Profile</p>
                          <p className="text-sm text-muted-foreground">Update your public mentor profile</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
