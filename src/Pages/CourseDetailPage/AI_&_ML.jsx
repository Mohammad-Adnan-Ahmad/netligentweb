import React from 'react'
import HeroSection from '../../components/CourseDetailComponent/HeroSection'
import CourseHighlights from '../../components/CourseDetailComponent/Coursehighlights'
import AboutCourse from '../../components/CourseDetailComponent/AboutCourse'
// import { Helmet } from 'react-helmet-async';
import { Head } from "vite-react-ssg";
import OurCourses from '../../components/HomeComponents/OurCourses'
import RecentPlacement from '../../components/HomeComponents/RecentPlacement'
import WhatIsCourse from '../../components/CourseDetailComponent/WhatIsAIML';
import ToolsTechnologies from '../../components/CourseDetailComponent/ToolsTechnologies';
import WhatYouWillLearn from '../../components/CourseDetailComponent/WhatYouWillLearn';
import WhoShouldJoin from '../../components/CourseDetailComponent/WhoShouldJoin';
import CourseDetailsTable from '../../components/CourseDetailComponent/CourseDetailsTable';
import CareerOpportunities from '../../components/CourseDetailComponent/CareerOpportunities';

function AIML() {
  const achieveItems = [
    "Understand core concepts of Artificial Intelligence and Machine Learning.",
    "Build and train machine learning models for practical problems.",
    "Apply AI techniques to automate and solve real-world challenges.",
    "Build a strong portfolio with hands-on AI & ML projects.",
    "Boost your career with in-demand skills.",
  ];



  const aiMlSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": "https://www.netligent.com/our-courses/ai-ml-course-in-bhopal/#course",
        "name": "Artificial Intelligence, Machine Learning & Generative AI Course",
        "description": "Learn Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, AI Agents, and Retrieval-Augmented Generation (RAG) with practical, hands-on training. Develop skills in Python, neural networks, large language models (LLMs), prompt engineering, AI agent development, RAG pipelines, and real-world AI projects.",
        "url": "https://www.netligent.com/our-courses/ai-ml-course-in-bhopal/",
        "provider": {
          "@type": "EducationalOrganization",
          "@id": "https://www.netligent.com/#organization",
          "name": "Netligent Technologies",
          "url": "https://www.netligent.com/"
        },
        "inLanguage": "en",
        "educationalLevel": "Beginner to Advanced",
        "about": [
          "Artificial Intelligence",
          "Machine Learning",
          "Deep Learning",
          "Python Programming",
          "NumPy",
          "Pandas",
          "Statistics and Probability",
          "Data Preprocessing",
          "Supervised Learning",
          "Unsupervised Learning",
          "Regression",
          "Classification",
          "Neural Networks",
          "Natural Language Processing",
          "Generative AI",
          "Large Language Models",
          "Prompt Engineering",
          "AI Agents",
          "Agentic AI",
          "Retrieval-Augmented Generation",
          "Vector Databases",
          "Embeddings",
          "RAG Pipelines",
          "AI Application Development",
          "Real-World AI Projects"
        ],
        "hasPart": {
          "@id": "https://www.netligent.com/our-courses/ai-ml-course-in-bhopal/#curriculum"
        }
      },
      {
        "@type": "ItemList",
        "@id": "https://www.netligent.com/our-courses/ai-ml-course-in-bhopal/#curriculum",
        "name": "AI, Machine Learning, Deep Learning and Generative AI Course Curriculum",
        "numberOfItems": 7,
        "itemListOrder": "https://schema.org/ItemListOrderAscending",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Python Programming, Statistics and Data Science Libraries"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Machine Learning: Supervised and Unsupervised Learning"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Deep Learning, Neural Networks and Model Development"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Natural Language Processing and Large Language Models"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Generative AI and Prompt Engineering"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "AI Agents, Agentic AI and RAG (Retrieval-Augmented Generation)"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Practical AI Applications and Real-World Projects"
          }
        ]
      }
    ]
  };


  return (
    <>
      <Head>
        <title>AI & ML Course in Bhopal | Netligent Technologies</title>
        <meta name="description" content="Master AI and Machine Learning fundamentals with Python, data preprocessing, supervised and unsupervised learning, model evaluation and real-world projects." />

        <meta name="keywords" content="ai ml course in bhopal, ai ml training in bhopal, companies into ai ml training in bhopal, ai ml college in bhopal, ai ml in bhopal, ai ml maters course fee bhopal" />
        {/* ✅ Canonical URL */}
        <link rel="canonical" href="https://www.netligent.com/our-courses/ai-ml-course-in-bhopal/" />
        <script type="application/ld+json">
          {JSON.stringify(aiMlSchema)}
        </script>
      </Head>

      <HeroSection
        backgroundURL='/AIML.png'
        course='AI & ML'
        title='AI & Machine Learning Course in Bhopal'
        headline='Build Intelligent Systems That Learn, Predict & Innovate.'
        subheadline='Master Artificial Intelligence and Machine Learning with Practical, Industry-Oriented Training at Netligent Technologies.'
        desc={[
          "Are you looking for an AI and Machine Learning Course in Bhopal to build a career in one of the most exciting areas of modern technology? Netligent Technologies offers a comprehensive AI & ML training program designed for students, graduates, freshers and working professionals who want to develop practical skills in Artificial Intelligence and Machine Learning.",
          "Learn how to develop intelligent applications using Python, TensorFlow, Scikit-learn, Deep Learning, Natural Language Processing (NLP) and Computer Vision.",
          "Our training approach combines fundamental concepts, programming, machine learning algorithms, hands-on exercises and real-world projects to help you understand how intelligent systems learn from data, recognise patterns, make predictions and automate tasks.",
          "Whether you are starting your technology journey or upgrading your existing technical knowledge, this course provides a structured learning path from foundational concepts to advanced AI and ML applications.",
        ]}
        highlightsTitle='AI & ML Course Highlights'
        highlights={[
          { icon: 'clock', label: 'Course Duration', value: '8–9 Months' },
          { icon: 'mode', label: 'Learning Mode', value: 'Online / Offline' },
          { icon: 'level', label: 'Course Level', value: 'Beginner to Advanced' },
          { icon: 'code', label: 'Core Programming', value: 'Python' },
          { icon: 'ml', label: 'Machine Learning', value: 'Scikit-learn' },
          { icon: 'dl', label: 'Deep Learning', value: 'TensorFlow & Neural Networks' },
          { icon: 'adv', label: 'Advanced Technologies', value: 'NLP & Computer Vision' },
          { icon: 'approach', label: 'Learning Approach', value: 'Practical & Project-based' },
          { icon: 'career', label: 'Career Support', value: 'Placement Assistance' },
          { icon: 'cert', label: 'Certification', value: 'Certificate of Completion' },
        ]}
        ctaPrimary='Enquire Now'
        ctaSecondary='Download Course Syllabus'
        duration='8-9 Months'
        rating='4.8/5'
        syllabus_link='DataScience_Broucher.pdf'
      />
      <CourseHighlights
        eyebrow="Why Netligent"
        headingPrefix="Why Choose Netligent for"
        headingAccent="AI & Machine Learning Training in Bhopal?"
        subheading={[
          "Choosing the right AI and ML training institute is an important step towards developing a strong foundation in artificial intelligence.",

        ]}
        items={[
          {
            icon: "graduation", color: "purple",
            title: "Industry-Relevant Curriculum",
            description: "Explore important concepts and technologies used in modern AI and machine learning applications.",
          },
          {
            icon: "laptop", color: "blue",
            title: "Hands-On Practical Projects",
            description: "Apply theoretical concepts through practical assignments and projects. Understand how machine learning models are trained, tested and evaluated.",
          },
          {
            icon: "userStar", color: "pink",
            title: "Expert Trainer Guidance",
            description: "Learn with guidance from experienced trainers who help simplify technical concepts, explain algorithms and resolve programming doubts.",
          },
          {
            icon: "growth", color: "gold",
            title: "Beginner-to-Advanced Learning",
            description: "Start with foundational concepts and gradually progress towards machine learning, deep learning and advanced AI applications.",
          },
          {
            icon: "monitor", color: "cyan",
            title: "Live and Interactive Sessions",
            description: "Participate in interactive training sessions, discuss concepts and receive personalised learning guidance.",
          },
          {
            icon: "briefcase", color: "orange",
            title: "Career and Placement Assistance",
            description: "Prepare for professional opportunities with resume guidance, interview preparation, career counselling and placement assistance.",
          },
          {
            icon: "headset", color: "teal",
            title: "Lifetime Learning Support",
            description: "Get continued access to learning resources and support as described in the institute's course offering. Confirm the applicable access terms with the admission team.",
          },
        ]}
        ctaText="Talk to an AI & ML Course Counsellor"
        ctaPhone="+918349530962"
      />
      <WhatIsCourse
        eyebrow="Introduction"
        headingPrefix="What Is"
        headingAccent="Artificial Intelligence and Machine Learning?"
        definitions={[
          {
            icon: "chip", color: "purple", tag: "AI",
            title: "Artificial Intelligence (AI)",
            description: "Artificial Intelligence (AI) is a field of computer science focused on developing systems that can perform tasks that typically require human intelligence, such as understanding language, recognising images, identifying patterns and supporting decision-making.",
          },
          {
            icon: "network", color: "cyan", tag: "ML",
            title: "Machine Learning (ML)",
            description: "Machine Learning (ML) is a branch of Artificial Intelligence that enables computer systems to learn patterns from data and improve their performance without being explicitly programmed for every individual task.",
          },
        ]}
        examplesIntro="These technologies are used in many modern applications."
        examplesTitle="Examples include:"
        examples={[
          { icon: "cart", color: "purple", text: "Recommendation systems used by e-commerce platforms." },
          { icon: "mic", color: "blue", text: "Voice assistants and conversational applications." },
          { icon: "shield", color: "teal", text: "Fraud detection systems in banking." },
          { icon: "scan", color: "orange", text: "Image and facial recognition technologies." },
          { icon: "wrench", color: "pink", text: "Predictive maintenance in manufacturing." },
          { icon: "chat", color: "cyan", text: "Intelligent chatbots and customer support systems." },
          { icon: "pulse", color: "gold", text: "Medical image analysis and decision-support applications." },
          { icon: "heart", color: "purple", text: "Personalised content recommendations." },
        ]}
        closing="Learning AI and Machine Learning helps you understand how these intelligent systems are developed and how they can solve practical problems." />
      
     <ToolsTechnologies
  eyebrow="Tech Stack"
  headingPrefix="Tools and Technologies"
  headingAccent="You Will Learn"
  subheading="The AI & ML course introduces learners to programming languages, libraries and frameworks used in artificial intelligence and machine learning development."
  columns={5}
  tools={[
    { icon: "code",      color: "blue",   name: "Python",          application: "Programming and AI development" },
    { icon: "sigma",     color: "teal",   name: "NumPy",           application: "Numerical computing" },
    { icon: "table",     color: "orange", name: "Pandas",          application: "Data processing and manipulation" },
    { icon: "chart",     color: "pink",   name: "Matplotlib",      application: "Data visualisation and charts" },
    { icon: "database",  color: "cyan",   name: "SQL",             application: "Querying and managing database data" },
    { icon: "dashboard", color: "gold",   name: "Power BI",        application: "Business dashboards and reports" },
    { icon: "sheet",     color: "teal",   name: "Excel",           application: "Spreadsheet analysis and reporting" },
    { icon: "branch",    color: "purple", name: "Scikit-learn",    application: "Machine learning algorithms" },
    { icon: "layers",    color: "orange", name: "TensorFlow",      application: "Deep learning and neural networks" },
    { icon: "eye",       color: "cyan",   name: "Computer Vision", application: "Image processing and visual recognition" },
    { icon: "chat",      color: "blue",   name: "LLMs",            application: "Large language models and text applications" },
    { icon: "search",    color: "pink",   name: "RAG",             application: "Retrieval-Augmented Generation for knowledge-based AI" },
    { icon: "bot",       color: "purple", name: "AI Agents",       application: "Building task-driven, autonomous AI workflows" },
    { icon: "sparkles",  color: "gold",   name: "Generative AI",   application: "Creating text, images and content with AI models" },
    { icon: "cycle",     color: "teal",   name: "MLOps",           application: "Deploying, monitoring and managing ML models" },
  ]}
  ctaText="Get the Complete AI & ML Syllabus"
  syllabusLink="DataScience_Broucher.pdf"
/>

 <WhatYouWillLearn
     eyebrow="Learning Outcomes"
     headingPrefix="What Will You Learn in the"
     headingAccent="AI & ML Course?"
     subheading="By completing the program and practical assignments, learners work towards developing the ability to:"
     items={[
       { icon: "chip",     color: "purple", text: "Understand Artificial Intelligence and Machine Learning fundamentals." },
       { icon: "code",     color: "blue",   text: "Write Python programs for AI applications." },
       { icon: "database", color: "teal",   text: "Prepare and process datasets." },
       { icon: "chart",    color: "orange", text: "Perform exploratory data analysis." },
       { icon: "branch",   color: "pink",   text: "Understand supervised and unsupervised learning." },
       { icon: "layers",   color: "cyan",   text: "Build machine learning models using Scikit-learn." },
       { icon: "target",   color: "gold",   text: "Train and evaluate predictive models." },
       { icon: "network",  color: "purple", text: "Understand neural networks and deep learning." },
       { icon: "cube",     color: "blue",   text: "Work with TensorFlow fundamentals." },
       { icon: "text",     color: "teal",   text: "Explore NLP and text-processing applications." },
       { icon: "eye",      color: "orange", text: "Understand computer vision fundamentals." },
       { icon: "rocket",   color: "pink",   text: "Develop practical AI and ML projects." },
       { icon: "folder",   color: "cyan",   text: "Present technical projects as part of a learning portfolio." },
     ]}
   />

   <WhoShouldJoin
     eyebrow="Who Is It For"
     headingPrefix="Who Should Join the"
     headingAccent="AI & Machine Learning Course?"
     subheading="Our AI and ML program is designed for learners interested in understanding intelligent technologies and building practical technical skills."
     audiences={[
       {
         icon: "graduation", color: "purple",
         title: "Students and Graduates",
         description: "Students pursuing Computer Science, IT, Engineering, Mathematics, Statistics or related educational programs can develop additional skills in AI and machine learning.",
       },
       {
         icon: "briefcase", color: "blue",
         title: "Working Professionals",
         description: "Professionals interested in understanding AI applications, upgrading their technical knowledge or exploring machine learning concepts can consider this program.",
       },
       {
         icon: "switch", color: "teal",
         title: "Career Switchers",
         description: "Individuals planning to move into the data or AI domain can begin with foundational programming and gradually progress towards machine learning.",
       },
       {
         icon: "store", color: "orange",
         title: "Entrepreneurs and Business Owners",
         description: "Business owners can explore how AI and machine learning support automation, customer insights, forecasting and business decision-making.",
       },
       {
         icon: "sparkles", color: "pink",
         title: "Beginners Interested in Artificial Intelligence",
         description: "Learners with an interest in intelligent technologies can start with foundational concepts and develop their knowledge through structured training.",
       },
     ]}
     eligibilityTitle="Eligibility"
     eligibility="An interest in programming, mathematics and technology is helpful. Basic computer knowledge is recommended. Learners without prior AI experience can discuss the beginner-level learning path with our admission team."
     ctaText="Talk to Admission Team"
     ctaTo="/contact-us/"
   />

   <CourseDetailsTable
     eyebrow="Course Overview"
     headingPrefix="AI and Machine Learning Course Duration, Mode"
     headingAccent="and Certification"
     detailLabel="Course Detail"
     infoLabel="Information"
     rows={[
       { icon: "book",      color: "purple", label: "Course Name",          value: "AI & Machine Learning" },
       { icon: "clock",     color: "blue",   label: "Duration",             value: "8–9 Months" },
       { icon: "mode",      color: "teal",   label: "Learning Mode",        value: "Online / Offline" },
       { icon: "level",     color: "orange", label: "Course Level",         value: "Beginner to Advanced" },
       { icon: "code",      color: "pink",   label: "Programming Language", value: "Python" },
       { icon: "branch",    color: "cyan",   label: "ML Framework",         value: "Scikit-learn" },
       { icon: "layers",    color: "gold",   label: "Deep Learning",        value: "TensorFlow" },
       { icon: "chip",      color: "purple", label: "Advanced Topics",      value: "NLP and Computer Vision" },
       { icon: "rocket",    color: "blue",   label: "Projects",             value: "Hands-on AI & ML projects" },
       { icon: "cert",      color: "teal",   label: "Certificate",          value: "Certificate of Completion" },
       { icon: "briefcase", color: "orange", label: "Career Support",       value: "Placement assistance" },
     ]}
     note="Contact the admission team for current fees, batch schedules, eligibility and certification details."
     ctaText="Call Admission Team"
     ctaPhone="+918349530962"
   />

   <CareerOpportunities
     eyebrow="Career Paths"
     headingPrefix="Career Opportunities After an"
     headingAccent="AI & Machine Learning Course"
     subheading={[
       "Artificial Intelligence and Machine Learning skills are used across industries such as finance, healthcare, retail, manufacturing, education, e-commerce and technology.",
       "After developing the required skills, practical experience and relevant qualifications, learners can explore different career paths.",
     ]}
     roles={[
       {
         icon: "network", color: "purple",
         title: "Machine Learning Engineer",
         description: "Work on developing, training, testing and improving machine learning models.",
       },
       {
         icon: "chip", color: "blue",
         title: "AI Developer",
         description: "Develop software applications that use artificial intelligence technologies to automate tasks and support intelligent functionality.",
       },
       {
         icon: "chart", color: "teal",
         title: "Junior Data Scientist",
         description: "Work with datasets, statistical techniques and machine learning approaches to identify patterns and generate insights.",
       },
       {
         icon: "text", color: "orange",
         title: "NLP Engineer – Entry-Level",
         description: "Explore text processing, language analysis and NLP-based application development.",
       },
       {
         icon: "eye", color: "pink",
         title: "Computer Vision Developer – Entry-Level",
         description: "Work with image processing, image recognition and computer vision applications.",
       },
       {
         icon: "layers", color: "cyan",
         title: "AI Application Developer",
         description: "Build applications that integrate AI capabilities into software systems.",
       },
       {
         icon: "search", color: "gold",
         title: "Machine Learning Analyst",
         description: "Support machine learning workflows through data preparation, model testing and analytical evaluation.",
       },
     ]}
     disclaimer="Career opportunities depend on individual skills, educational background, experience, project portfolio and employer requirements. Completing a course does not guarantee a specific job or salary."
   />

      <AboutCourse
        about_desc="Artificial Intelligence is transforming the way we live, work and solve complex problems. This course is designed to build your strong foundation in AI and Machine Learning, helping you understand data, train intelligent models and develop solutions that can learn, predict and automate real-world tasks."
        course_img="/AIML_Illus.png"
        courseName='AI & ML'
        achieveItems={achieveItems}
      />

      <RecentPlacement />
      <OurCourses badge='More Courses' />
    </>
  )
}

export default AIML