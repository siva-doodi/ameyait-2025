import React from "react";
import MyImage from '../components/MyImage'
import TextCard from '../components/common/TextCard'
import RoundButton from '../components/common/RoundButton'
import Text from '../components/common/Text'
import {
  Headphones,
  Wrench,
  Code,
  Brain,
  Cloud,
  Lightbulb,
  Zap, // Added Zap icon for a tech feel
  ShieldCheck, // Added ShieldCheck
  Globe, // Added Globe
  LightbulbOff // Added LightbulbOff
} from "lucide-react"; // install: npm i lucide-react
import Link from "next/link"; // Assuming Next.js or similar for Link/MyImage

const AboutPage = () => {
  const cultureData = [
    {
      title: "Flexible Work",
      description: "Flexible hours, and supportive PTO policies that help you balance work and life.",
      icon: "/icons/working_3264753.png",
    },
    {
      title: "Innovation First",
      description: "Opportunities to experiment with new ideas, cutting-edge tools, and emerging technologies without fear of failure.",
      icon: "/icons/idea_13453744.png",
    },
    {
      title: "Collaborative Environment",
      description: "Open communication, team brainstorming sessions, and cross-functional projects to fuel creativity and problem-solving.",
      icon: "/icons/work-team_5085095.png",
    },
    {
      title: "Inclusive Culture",
      description: "A respectful, diverse, and welcoming workplace where every voice is heard and valued.",
      icon: "/icons/people_16441691.png",
    },
  ];
  const services = [
    {
      icon: <Headphones size={32} className="text-primary-text" />,
      title: "24/7 Dedicated Support & Maintenance",
      desc: "Round-the-clock technical assistance with proactive monitoring and rapid issue resolution."
    },
    {
      icon: <Wrench size={32} className="text-primary-text" />,
      title: "End-to-End SAP Solutions",
      desc: "Complete SAP CPI, ABAP, MM, and S/4HANA services from consultation to implementation and ongoing optimization."
    },
    {
      icon: <Code size={32} className="text-primary-text" />,
      title: "Custom Web & Application Development",
      desc: "Full-cycle development services creating scalable, secure applications tailored to your business needs."
    },
    {
      icon: <Brain size={32} className="text-primary-text" />,
      title: "AI-Powered Digital Transformation",
      desc: "Intelligent automation solutions that enhance operational efficiency and drive data-driven decision making."
    },
    {
      icon: <Cloud size={32} className="text-primary-text" />,
      title: "Secure Cloud Infrastructure Management",
      desc: "Complete cloud migration, optimization, and management services ensuring scalability and cost-effectiveness."
    },
    {
      icon: <Lightbulb size={32} className="text-primary-text" />,
      title: "Strategic IT Consulting & Integration",
      desc: "Expert technology guidance and seamless system integration aligned with your business objectives."
    },
  ];

  const whychoose = [

    {
      icon: <Lightbulb size={24} className="text-white" />,
      title: "Innovative Solutions",
      desc: "We leverage emerging technologies to deliver cutting-edge solutions aligned with industry best practices."
    },
    {
      icon: <ShieldCheck size={24} className="text-white" />,
      title: "Trusted Partnership",
      desc: "We build trust through transparency, open communication, and consistent delivery, backed by a proven record of long-term client success."
    },
    {
      icon: <Zap size={24} className="text-white" />,
      title: "Core Expertise",
      desc: "We combine multi-domain expertise with industry knowledge to deliver high-quality solutions and align technology with business goals."
    },
    {
      icon: <Globe size={24} className="text-white" />,
      title: "Scalable Solutions",
      desc: "Our scalable solutions adapt to evolving market conditions and business needs, ensuring future-proof operations."
    }

  ]
  return (
    <>
      <section className="bg-white text-gray-800 ">
        {/* Hero Section - Elevated to be more punchy and use primary color */}
        <section className="bg-primary-bg mt-16 py-16 px-4 md:px-24">
          <div className="max-w-7xl mx-auto flex flex-col justify-center items-center lg:flex-row gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <p className="text-sm font-semibold uppercase text-primary-text mb-2">Our Foundation</p>
              <h1 className="text-4xl sm:text-5xl lg:text-4xl font-extrabold leading-tight mb-6 text-gray-900">
                We <span className="text-primary-text">engineer intelligence</span> and technology to redefine what’s possible.
              </h1>
              <p className="text-lg text-secondary-text mb-8 max-w-lg lg:max-w-none">
                At the pinnacle of progress, we weave AI, SAP, and Cloud expertise into powerful innovations that not only shape the future but redefine what’s possible for businesses and communities worldwide.
              </p>
              <Link href="/contact">
                <RoundButton className="bg-primary-text hover:bg-opacity-90 text-white transition duration-300">
                  Connect With Our Team
                </RoundButton>
              </Link>
            </div>
            <div className="lg:w-1/2 rounded-xl overflow-hidden  bg-white shadow-2xl">
              <MyImage
                src="/images/about-hero.png" // Replace with a more abstract/tech image if possible
                alt="Digital Transformation"
                width={700}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* Vision & Mission Cards - Using Custom Colors in a Modern Layout */}
        <div className="max-w-7xl mx-auto px-6 lg:px-24 py-24 grid md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="p-8 rounded-3xl shadow-lg bg-white border-t-8 border-primary-text transition-all duration-300 hover:shadow-xl">
            <Text variant="h3" className="text-2xl font-bold mb-4 text-primary-text">
              Our Mission
            </Text>
            <Text variant="p" className="text-gray-700">
              Ameya IT Solutions combines creativity and technology to deliver AI, SAP, cloud, and immersive solutions. We innovate to solve complex problems and empower clients to thrive in a connected, future-ready world.
            </Text>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-3xl shadow-lg bg-white border-t-8 border-primary-text transition-all duration-300 hover:shadow-xl">
            <Text variant="h3" className="text-2xl font-bold mb-4 text-primary-text">
              Our Vision
            </Text>
            <Text variant="p" className="text-gray-700">
              To be the catalyst for global digital transformation — turning bold ideas into intelligent, future-ready solutions that inspire continuous innovation, empower businesses, and accelerate their success worldwide.
            </Text>
          </div>
        </div>

        {/* What We Offer (Services) - Clean and Professional Grid */}
        <div className="bg-secondary-bg py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-24 text-center ">
            <Text variant="h2" className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900">
              Our Core Services
            </Text>
            <p className="text-lg text-secondary-text mb-16 max-w-3xl mx-auto">
              We provide a comprehensive suite of IT solutions, from strategic consulting to end-to-end implementation and support.
            </p>
            <section className="py-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {services.map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex flex-col items-start text-left p-6 bg-white rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:border-primary-text border border-transparent"
                  >
                    <div className="p-3 mb-4 rounded-lg bg-primary-bg text-primary-text">
                      {icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                      {title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Our Culture - Use the primary background color for a distinct section */}
        <section className="py-28 bg-primary-bg lg:px-20">

    <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900">
            The Ameya Culture
        </h2>
        <p className="text-gray-700 text-lg max-w-3xl mx-auto mt-4">
            A culture of bold thinking, collaboration, and constant innovation.
        </p>
    </div>

    <div className="space-y-20">
        {cultureData.map((item, index) => (
            <div 
                key={index}
                className={`
                    flex items-center gap-16 
                    ${index % 2 !== 0 ? "flex-row-reverse" : ""}
                `}
            >
                {/* ICON AREA */}
                <div className="flex-shrink-0">
                    <div className="
                        w-24 h-24 rounded-xl bg-primary-bg hover:bg-primary-text transition 
                        flex justify-center items-center shadow-xl border border-primary-text
                    ">
                        <MyImage
                            src={item.icon}
                            alt={item.title}
                            width={45}
                            height={45}
                            className="object-contain hover:invert transition"
                        />
                    </div>
                </div>

                {/* CONTENT */}
                <div className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200">
                    <h3 className="text-2xl font-bold text-primary-text mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-md leading-relaxed">{item.description}</p>
                </div>

            </div>
        ))}
    </div>

</section>

        
        {/* Why Choose Ameya - Stronger Visuals with Primary Text Color */}
        <div className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-24 text-center">
            <Text variant="h2" className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
              Why Partner with Ameya?
            </Text>
            <Text variant="p" className="text-lg text-secondary-text mb-12">
              Innovation Meets Reliability - Your Strategic Advantage
            </Text>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {
                whychoose.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-text mb-4 mx-auto">
                        {item.icon}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                    <Text variant="p" className="text-sm text-gray-600">{item.desc}</Text>
                  </div>
                ))
              }
            </div>
          </div>
        </div>

      </section>

    </>
  )
}
export default AboutPage