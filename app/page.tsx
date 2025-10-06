import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Clock, Users, Star, TrendingUp, Award, Video } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col gap-6">
              <Badge className="w-fit" variant="secondary">
                <TrendingUp className="mr-1 h-3 w-3" />
                Trusted by 10,000+ Students
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
                Learn Industry-Relevant Skills Fast with <span className="text-primary">Micro-Courses</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Bridge your academic learning with real-world industry skills in just 1–2 weeks.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/courses">
                  <Button size="lg" className="w-full sm:w-auto">
                    Browse Courses
                  </Button>
                </Link>
                <Link href="/mentors">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Become a Mentor
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 shadow-2xl overflow-hidden">
                <img
                  src="/students-learning-online-video-course-on-laptop.jpg"
                  alt="Students learning"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-lg bg-card p-4 shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">500+ Video Lessons</p>
                    <p className="text-xs text-muted-foreground">Project-based learning</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why EduSnap Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Why EduSnap?</h2>
            <p className="text-lg text-muted-foreground">Learn faster with our unique approach</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-2">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Short, Focused Courses (1–2 Weeks)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Complete industry-relevant courses in just 1-2 weeks with bite-sized video lessons designed to fit
                  your busy schedule.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Mentors from Real Industry Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Learn from professionals currently working in top Indonesian and international companies with
                  real-world expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Micro-Credentials Recognized by Companies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Earn certificates that are valued by employers and demonstrate your practical skills in the job
                  market.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Featured Courses</h2>
            <p className="text-lg text-muted-foreground">Start learning with our most popular courses</p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {[
                {
                  title: "UI/UX Design Fundamentals",
                  mentor: "Sarah Johnson",
                  duration: "2 weeks",
                  students: 1250,
                  rating: 4.8,
                  category: "Design",
                  image: "ui ux design course thumbnail",
                },
                {
                  title: "Full-Stack Web Development",
                  mentor: "Michael Chen",
                  duration: "2 weeks",
                  students: 2100,
                  rating: 4.9,
                  category: "Development",
                  image: "web development coding screen",
                },
                {
                  title: "Digital Marketing Strategy",
                  mentor: "Amanda Lee",
                  duration: "1 week",
                  students: 890,
                  rating: 4.7,
                  category: "Business",
                  image: "digital marketing analytics dashboard",
                },
                {
                  title: "Mobile App Development",
                  mentor: "David Kumar",
                  duration: "2 weeks",
                  students: 1560,
                  rating: 4.8,
                  category: "Development",
                  image: "mobile app development interface",
                },
                {
                  title: "Data Analytics with Python",
                  mentor: "Lisa Wang",
                  duration: "2 weeks",
                  students: 1780,
                  rating: 4.9,
                  category: "Data Science",
                  image: "data analytics python code",
                },
                {
                  title: "Content Creation & Video Editing",
                  mentor: "Ryan Martinez",
                  duration: "1 week",
                  students: 950,
                  rating: 4.6,
                  category: "Creative",
                  image: "video editing software timeline",
                },
              ].map((course, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={`/.jpg?height=300&width=400&query=${course.image}`}
                          alt={course.title}
                          className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary">{course.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span className="text-sm font-medium">{course.rating}</span>
                          </div>
                        </div>
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                        <CardDescription>by {course.mentor}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {course.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {course.students.toLocaleString()}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Link href={`/courses/${index + 1}`} className="w-full">
                          <Button className="w-full">View Course</Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>

          <div className="mt-12 text-center">
            <Link href="/courses">
              <Button size="lg" variant="outline">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">What Our Students Say</h2>
            <p className="text-lg text-muted-foreground">Join thousands of satisfied learners</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/.jpg?height=60&width=60&query=professional indonesian female student portrait"
                    alt="Siti Nurhaliza"
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <CardTitle className="text-lg">Siti Nurhaliza</CardTitle>
                    <CardDescription>UI/UX Design Student</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "EduSnap helped me land my first internship! The UI/UX course was practical and taught me skills I
                  could immediately apply. The mentors are amazing!"
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/.jpg?height=60&width=60&query=professional indonesian male student portrait"
                    alt="Budi Santoso"
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <CardTitle className="text-lg">Budi Santoso</CardTitle>
                    <CardDescription>Web Development Student</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "The best investment I made during university. In just 2 weeks, I built a full-stack project that
                  impressed recruiters. Highly recommend!"
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/.jpg?height=60&width=60&query=professional indonesian female student portrait smiling"
                    alt="Dewi Lestari"
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <CardTitle className="text-lg">Dewi Lestari</CardTitle>
                    <CardDescription>Digital Marketing Student</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "Perfect for busy students! The short format and project-based approach made learning enjoyable. I now
                  run social media campaigns for local businesses."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
