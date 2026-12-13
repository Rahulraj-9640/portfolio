import { useCallback, useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import BlogPreview from '../components/sections/BlogPreview';
import Services from '../components/sections/Services';
import Contact, { ContactModal } from '../components/sections/Contact';
import { fetchAbout, fetchSkills, fetchProjects, fetchExperience, fetchEducation, fetchBlogs } from '../utils/api';

export default function Home({ about, skills, grouped, projects, total, experiences, education, blogs }) {
  const [talkOpen, setTalkOpen] = useState(false);
  const openTalk  = useCallback(() => setTalkOpen(true), []);
  const closeTalk = useCallback(() => setTalkOpen(false), []);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rahulkumar.dev';
  const metaTitle = about?.seo?.metaTitle || `${about?.name || 'Rahul Kumar'} — ${about?.title || 'Full Stack Developer'}`;
  const metaDesc  = about?.seo?.metaDescription || about?.bio || 'Full Stack Developer specializing in React, Node.js, and MongoDB.';
  const ogImage   = about?.seo?.ogImage || about?.avatar || `${siteUrl}/og-default.png`;

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description"          content={metaDesc} />
        <meta name="keywords"             content={(about?.seo?.keywords || ['Full Stack Developer', 'React', 'Node.js']).join(', ')} />
        <meta name="author"               content={about?.name || 'Rahul Kumar'} />
        <meta name="viewport"             content="width=device-width, initial-scale=1" />
        <meta name="robots"               content="noindex, follow" />
        <link rel="canonical"             href={siteUrl} />

        {/* Open Graph */}
        <meta property="og:type"          content="website" />
        <meta property="og:url"           content={siteUrl} />
        <meta property="og:title"         content={metaTitle} />
        <meta property="og:description"   content={metaDesc} />
        <meta property="og:image"         content={ogImage} />
        <meta property="og:image:width"   content="1200" />
        <meta property="og:image:height"  content="630" />

        {/* Twitter */}
        <meta name="twitter:card"         content="summary_large_image" />
        <meta name="twitter:title"        content={metaTitle} />
        <meta name="twitter:description"  content={metaDesc} />
        <meta name="twitter:image"        content={ogImage} />
        {about?.social?.twitter && (
          <meta name="twitter:creator"    content={`@${about.social.twitter.split('/').pop()}`} />
        )}

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": about?.name || "Rahul Kumar",
            "url": siteUrl,
            "jobTitle": about?.title || "Full Stack Developer",
            "description": metaDesc,
            "address": { "@type": "PostalAddress", "addressCountry": "IN" },
            "sameAs": [
              about?.social?.github,
              about?.social?.linkedin,
              about?.social?.twitter,
            ].filter(Boolean),
          })}}
        />
      </Head>

      <div className="bg-cream text-ink font-jakarta min-h-screen overflow-x-clip">
        <Navbar onHome onTalk={openTalk} />
        <main>
          <Hero        about={about} skills={skills} education={education} />
          <Skills      skills={skills} />
          <Services />
          <Projects    projects={projects} />
          <Experience  experiences={experiences} />
          <About       about={about} education={education} />
          <BlogPreview blogs={blogs} />
          <Contact     about={about} onTalk={openTalk} />
        </main>
        <Footer />
        <ContactModal open={talkOpen} onClose={closeTalk} />
      </div>
    </>
  );
}

// The public site is designed for the light (cream) look; admin pages keep their own theme toggle.
Home.theme = 'light';

export async function getServerSideProps() {
  try {
    const [about, skillsData, projectsData, experiences, education, blogsData] = await Promise.allSettled([
      fetchAbout(),
      fetchSkills(),
      fetchProjects({ limit: 12, page: 1 }),
      fetchExperience(),
      fetchEducation(),
      fetchBlogs({ limit: 3, published: 'true' }),
    ]);

    return {
      props: {
        about:       about.status === 'fulfilled'       ? about.value           : null,
        skills:      skillsData.status === 'fulfilled'  ? skillsData.value.data : [],
        grouped:     skillsData.status === 'fulfilled'  ? skillsData.value.grouped : {},
        projects:    projectsData.status === 'fulfilled'? projectsData.value.data : [],
        total:       projectsData.status === 'fulfilled'? projectsData.value.total : 0,
        experiences: experiences.status === 'fulfilled' ? experiences.value     : [],
        education:   education.status === 'fulfilled'   ? education.value       : [],
        blogs:       blogsData.status === 'fulfilled'   ? blogsData.value.data  : [],
      },
    };
  } catch (err) {
    console.error('SSR error:', err.message);
    return { props: { about: null, skills: [], grouped: {}, projects: [], total: 0, experiences: [], education: [], blogs: [] } };
  }
}
