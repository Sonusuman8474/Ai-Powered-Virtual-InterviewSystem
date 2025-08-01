import { Sparkles, Code, BarChart, Clock, Mic, TrendingUp, Users, Video, Target, Brain, BookOpen } from "lucide-react";
import Marquee from "react-fast-marquee";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { MarqueImg } from "@/components/marquee-img.tsx";
import { Link } from "react-router-dom";

const HomePage = () => {
  const marqueeColors = [
    "bg-red-300",
    "bg-blue-300",
    "bg-green-300",
    "bg-yellow-300",
    "bg-purple-300",
    "bg-pink-300",
  ];

  return (
    <div className="flex-col w-full pb-24">
      <Container>
        <div className="my-8">
          <h2 className="text-3xl text-center md:text-left md:text-6xl transition-all duration-300 hover:text-blue-600 hover:scale-105">
            <span className="text-outline font-extrabold md:text-8xl transition-all duration-300 hover:text-purple-600">
              AI Superpower
            </span>
            <span className="text-gray-500 font-extrabold transition-all duration-300 hover:text-blue-500">
              - A better way to
            </span>
            <br />
            improve your interview chances and skills
          </h2>
          <p className="mt-4 text-muted-foreground text-sm transition-all duration-300 hover:text-blue-500 hover:scale-105">
            Boost your interview skills and increase your success rate with
            AI-driven insights. Discover a smarter way to prepare, practice, and
            stand out.
          </p>
        </div>

        <div className="flex w-full items-center justify-evenly md:px-12 md:py-16 md:items-center md:justify-end gap-12">
          <p className="text-3xl font-semibold text-gray-900 text-center transition-all duration-300 hover:text-blue-600 hover:scale-105">
            250k+
            <span className="block text-xl text-muted-foreground font-normal transition-all duration-300 hover:text-blue-500">
              Offers Received
            </span>
          </p>
          <p className="text-3xl font-semibold text-gray-900 text-center transition-all duration-300 hover:text-blue-600 hover:scale-105">
            1.2M+
            <span className="block text-xl text-muted-foreground font-normal transition-all duration-300 hover:text-blue-500">
              Interview Aced
            </span>
          </p>
        </div>

        <div className="w-full mt-4 rounded-xl bg-gray-100 h-[420px] drop-shadow-md overflow-hidden relative transition-all duration-300 hover:shadow-xl grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-full">
            <img
              src="img/hero photo.jpg"
              alt="AI-powered virtual interview"
              className="w-full h-full object-cover rounded-l-xl transition-all duration-300 hover:scale-110"
            />
            <div className="absolute top-4 left-4 px-4 py-2 rounded-md bg-white/40 backdrop-blur-md transition-all duration-300 hover:bg-white/60 hover:text-blue-600">
              Interviews Copilot©
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 bg-white/90 backdrop-blur-md">
            <h3 className="text-2xl font-semibold text-gray-900 transition-all duration-300 hover:text-blue-600">
              Master Your Interviews with AI
            </h3>
            <p className="mt-4 text-sm text-neutral-500 transition-all duration-300 hover:text-blue-500">
              Leverage cutting-edge AI technology to simulate real-world interviews, receive instant feedback, and refine your skills to land your dream job.
            </p>
            <Link to={"/generate"} className="mt-6">
              <Button className="w-full md:w-auto transition-all duration-300 hover:bg-blue-600 hover:scale-105">
                Start Practicing <Sparkles className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </Container>

      <div className="w-full my-12 py-6 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-xl shadow-xl transition-all duration-300 hover:shadow-2xl">
        <Marquee pauseOnHover speed={60} gradient={false}>
          {[
            "img/logo/firebase.png",
            "img/logo/meet.png",
            "img/logo/zoom.png",
            "img/logo/firebase.png",
            "img/logo/microsoft.png",
            "img/logo/meet.png",
            "img/logo/tailwindcss.png",
            "img/logo/microsoft.png",
          ].map((img, index) => (
            <MarqueImg
              key={`${img}-${index}`}
              img={img}
              className={`mx-4 p-4 rounded-xl shadow-lg border-2 ${marqueeColors[index % marqueeColors.length]} border-${marqueeColors[index % marqueeColors.length].replace('bg-', '')} transition-transform duration-300 hover:scale-110 hover:shadow-2xl hover:rotate-3`}
            />
          ))}
        </Marquee>
      </div>

      <Container className="py-8 space-y-8">
        <h2 className="tracking-wide text-xl text-gray-800 font-semibold transition-all duration-300 hover:text-blue-600 hover:scale-105">
          Build the Ultimate Interview Experience with AI-Driven Content
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="col-span-1 md:col-span-3">
            <img
              src="img/office.jpg"
              alt=""
              className="w-full max-h-96 rounded-md object-cover transition-all duration-300 hover:scale-105"
            />
          </div>
          <div className="col-span-1 md:col-span-2 gap-8 max-h-96 min-h-96 w-full flex flex-col items-center justify-center text-center">
            <p className="text-center text-muted-foreground transition-all duration-300 hover:text-blue-500 hover:scale-105">
              Transform the way you prepare, gain confidence, and boost your
              chances of landing your dream job. Let AI be your edge in
              today's competitive job market.
            </p>
            <Link to={"/generate"} className="w-full">
              <Button className="w-3/4 transition-all duration-300 hover:bg-blue-600 hover:scale-105">
                Generate <Sparkles className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </Container>

      {/* Your Comprehensive Interview Toolkit Section */}
      <div className="w-full py-12">
        <Container>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 transition-all duration-300 hover:text-blue-600 hover:scale-105">
              Your Comprehensive <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-400">Interview Toolkit</span>
            </h2>
            <p className="text-gray-600 mt-2 transition-all duration-300 hover:text-blue-500 hover:scale-105">
              Our comprehensive platform is designed to prepare you for every aspect of the interview process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Interview Recording & Playback */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Interview Recording & Playback
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Review your practice sessions with detailed playback features and identify areas for improvement.
              </p>
            </div>

            {/* Card 2: Personalized Interview Coaching */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Personalized Interview Coaching
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Receive tailored feedback and guidance based on your target roles, experience level, and career goals.
              </p>
            </div>

            {/* Card 3: Advanced AI Analysis */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Advanced AI Analysis
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Our sophisticated algorithms analyze your responses, technical knowledge, and communication style for comprehensive feedback.
              </p>
            </div>

            {/* Card 4: Comprehensive Question Bank */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Comprehensive Question Bank
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Access thousands of real interview questions from top tech companies, curated by industry experts.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* Why Choose Virtual Interview AI? Section */}
      <div className="w-full py-12">
        <Container>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 transition-all duration-300 hover:text-blue-600 hover:scale-105">
              Why Choose <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-400">Virtual Interview AI?</span>
            </h2>
            <p className="text-gray-600 mt-2 transition-all duration-300 hover:text-blue-500 hover:scale-105">
              Our platform stands out with these powerful features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: AI-Powered Mock Interviews */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Code className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                AI-Powered Mock Interviews
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Experience realistic technical and behavioral interviews with our advanced AI Interviewer that adapts to your responses in real-time.
              </p>
            </div>

            {/* Card 2: Real-time Performance Analysis */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <BarChart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Real-time Performance Analysis
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Get instant feedback on your responses, including technical accuracy, communication skills, and confidence metrics.
              </p>
            </div>

            {/* Card 3: 24/7 Practice Platform */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                24/7 Practice Platform
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Access our platform anytime to practice interviews at your convenience, with no scheduling constraints.
              </p>
            </div>

            {/* Card 4: Multi-format Responses */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Mic className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Multi-format Responses
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Practice with voice, text, or video responses, perfect for both technical and behavioral interview preparation.
              </p>
            </div>

            {/* Card 5: Detailed Progress Analytics */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Detailed Progress Analytics
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Track your improvement with comprehensive metrics, including response quality, technical depth, and communication effectiveness.
              </p>
            </div>

            {/* Card 6: Expert Community Support */}
            <div className="group p-6 bg-gray-100 rounded-xl border border-gray-300 transition-all duration-300 hover:scale-105 hover:bg-gray-200">
              <div className="text-gray-500 mb-4 transition-all duration-300 hover:text-blue-600">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-all duration-300 hover:text-blue-600">
                Expert Community Support
              </h3>
              <p className="text-gray-600 text-sm transition-all duration-300 hover:text-blue-500">
                Connect with experienced professionals and get insights from successful candidates who landed their dream jobs.
              </p>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default HomePage;