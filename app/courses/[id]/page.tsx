import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Clock, Users, Star, Award, Video, CheckCircle2, PlayCircle, Globe, Calendar, BarChart } from "lucide-react"

const courseData = {
  id: 1,
  title: "UI/UX Design Fundamentals",
  subtitle: "Master the essentials of user interface and user experience design",
  mentor: {
    name: "Sarah Johnson",
    title: "Senior UX Designer at Google",
    avatar: "professional woman designer",
    bio: "Sarah has over 10 years of experience in UX design, having worked with Fortune 500 companies including Google, Microsoft, and Amazon. She specializes in user research, interaction design, and design systems. Sarah is passionate about teaching and has helped thousands of students launch their design careers.",
    students: 5240,
    courses: 8,
    rating: 4.9,
  },
  duration: "2 weeks",
  students: 1250,
  rating: 4.8,
  reviews: 342,
  category: "Design",
  level: "Beginner",
  price: "Rp 299,000",
  language: "Bahasa Indonesia & English",
  lastUpdated: "January 2025",
  image: "ui ux design course hero",
  description:
    "Learn the fundamentals of UI/UX design and create beautiful, user-friendly interfaces. This course covers design principles, user research, wireframing, prototyping, and usability testing. Perfect for beginners looking to start a career in design.",
  whatYouWillLearn: [
    "Understand core UX design principles and methodologies",
    "Conduct user research and create user personas",
    "Design wireframes and high-fidelity mockups",
    "Build interactive prototypes using Figma",
    "Perform usability testing and iterate on designs",
    "Create a complete design portfolio project",
  ],
  requirements: ["Basic computer skills", "Figma account (free)", "Passion for design"],
  sampleProjects: [
    "Mobile app wireframe for a food delivery service",
    "User persona and journey map for an e-commerce platform",
    "Complete UI design for a productivity app",
  ],
  curriculum: [
    {
      week: "Week 1: Design Foundations",
      lessons: [
        { title: "Introduction to UI/UX Design", duration: "15 min", type: "video" },
        { title: "Design Thinking Process", duration: "20 min", type: "video" },
        { title: "User Research Methods", duration: "18 min", type: "video" },
        { title: "Creating User Personas", duration: "18 min", type: "video" },
        { title: "Information Architecture", duration: "20 min", type: "video" },
        { title: "Week 1 Project: User Research", duration: "2 hours", type: "project" },
      ],
    },
    {
      week: "Week 2: Design & Prototyping",
      lessons: [
        { title: "Wireframing Basics", duration: "20 min", type: "video" },
        { title: "Visual Design Principles", duration: "18 min", type: "video" },
        { title: "Color Theory & Typography", duration: "18 min", type: "video" },
        { title: "Prototyping in Figma", duration: "20 min", type: "video" },
        { title: "Usability Testing", duration: "20 min", type: "video" },
        { title: "Final Project: Complete App Design", duration: "4 hours", type: "project" },
      ],
    },
  ],
  studentReviews: [
    {
      name: "Ahmad Rizki",
      avatar: "indonesian male student",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "This course completely changed my perspective on design. Sarah's teaching style is clear and practical. I was able to create my first app design within 2 weeks!",
    },
    {
      name: "Siti Nurhaliza",
      avatar: "indonesian female student",
      rating: 5,
      date: "1 month ago",
      comment:
        "As a computer science student, I had no design background. This course made everything so easy to understand. The projects were challenging but rewarding.",
    },
    {
      name: "Budi Santoso",
      avatar: "indonesian male professional",
      rating: 4,
      date: "3 weeks ago",
      comment:
        "Great course for beginners! The curriculum is well-structured and the lessons are bite-sized. I wish there were more advanced topics, but overall excellent value.",
    },
  ],
}

export default function CourseDetailPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-primary/10 to-background border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{courseData.category}</Badge>
            <Badge variant="outline">{courseData.level}</Badge>
          </div>

          <h1 className="text-3xl font-bold tracking-tight mb-3 md:text-4xl lg:text-5xl">{courseData.title}</h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl">{courseData.subtitle}</p>

          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <Avatar className="h-10 w-10">
                <AvatarImage src={`/.jpg?height=40&width=40&query=${courseData.mentor.avatar}`} />
                <AvatarFallback>{courseData.mentor.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{courseData.mentor.name}</p>
                <p className="text-xs text-muted-foreground">{courseData.mentor.title}</p>
              </div>
            </div>

            <Separator orientation="vertical" className="h-10" />

            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-primary text-primary" />
              <span className="font-semibold">{courseData.rating}</span>
              <span className="text-muted-foreground text-sm">({courseData.reviews} reviews)</span>
            </div>

            <Separator orientation="vertical" className="h-10" />

            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-sm">{courseData.students.toLocaleString()} students</span>
            </div>

            <Separator orientation="vertical" className="h-10" />

            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{courseData.duration}</span>
            </div>
          </div>

          <Link href="/signup">
            <Button size="lg" className="font-semibold">
              Enroll Now
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview Section */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{courseData.description}</p>

                <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                <div className="grid gap-3 md:grid-cols-2 mb-6">
                  {courseData.whatYouWillLearn.map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-4">Sample Projects</h3>
                <ul className="space-y-2 mb-6">
                  {courseData.sampleProjects.map((project, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      {project}
                    </li>
                  ))}
                </ul>

                <h3 className="text-xl font-semibold mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {courseData.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              {/* Curriculum Section */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Curriculum</h2>
                <p className="text-muted-foreground mb-6">
                  {courseData.curriculum.reduce((acc, week) => acc + week.lessons.length, 0)} lessons • All lessons are
                  15-20 minutes
                </p>
                <Accordion type="single" collapsible className="w-full">
                  {courseData.curriculum.map((week, weekIndex) => (
                    <AccordionItem key={weekIndex} value={`week-${weekIndex}`}>
                      <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                        <div className="flex items-center justify-between w-full pr-4">
                          <span>{week.week}</span>
                          <span className="text-sm text-muted-foreground font-normal">
                            {week.lessons.length} lessons
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pt-2">
                          {week.lessons.map((lesson, lessonIndex) => (
                            <div
                              key={lessonIndex}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <PlayCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                <div>
                                  <p className="font-medium">{lesson.title}</p>
                                  <p className="text-sm text-muted-foreground capitalize">{lesson.type}</p>
                                </div>
                              </div>
                              <span className="text-sm text-muted-foreground flex-shrink-0">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              <Separator />

              {/* Instructor Bio Section */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Instructor</h2>
                <Card>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={`/.jpg?height=80&width=80&query=${courseData.mentor.avatar}`} />
                        <AvatarFallback className="text-2xl">{courseData.mentor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-1">{courseData.mentor.name}</CardTitle>
                        <CardDescription className="text-base mb-4">{courseData.mentor.title}</CardDescription>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-primary" />
                            <span className="font-medium">{courseData.mentor.rating}</span>
                            <span className="text-muted-foreground">Instructor Rating</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{courseData.mentor.students.toLocaleString()}</span>
                            <span className="text-muted-foreground">Students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Video className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{courseData.mentor.courses}</span>
                            <span className="text-muted-foreground">Courses</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{courseData.mentor.bio}</p>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              {/* Reviews Section */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
                <div className="space-y-6">
                  {courseData.studentReviews.map((review, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={`/.jpg?height=40&width=40&query=${review.avatar}`} />
                              <AvatarFallback>{review.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{review.name}</p>
                              <p className="text-sm text-muted-foreground">{review.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20 shadow-lg">
                <CardHeader className="p-0">
                  <div className="aspect-video rounded-t-lg overflow-hidden">
                    <img
                      src={`/.jpg?height=300&width=400&query=${courseData.image}`}
                      alt={courseData.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">{courseData.price}</div>
                    <p className="text-sm text-muted-foreground">One-time payment, lifetime access</p>
                  </div>

                  <Link href="/signup" className="block">
                    <Button className="w-full" size="lg">
                      Enroll Now
                    </Button>
                  </Link>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="font-semibold">This course includes:</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>12 video lessons</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{courseData.duration} duration</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BarChart className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{courseData.level} level</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>Certificate of completion</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>{courseData.language}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span>Updated {courseData.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
