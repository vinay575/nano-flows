import { useState } from 'react';
import { Target, Users, Rocket, TrendingUp, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState(0);

  const missionImages = [
    { url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop', title: 'Innovation', description: 'Driving technological advancement' },
    { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop', title: 'Collaboration', description: 'Working together for success' },
    { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop', title: 'Strategy', description: 'Planning for the future' },
    { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop', title: 'Excellence', description: 'Commitment to quality' },
    { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop', title: 'Digital Transformation', description: 'Evolving with technology' },
  ];

  const teamMembers = [
    { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop', name: 'Sarah Chen', role: 'CEO & Founder', portfolio: '#' },
    { url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop', name: 'Marcus Johnson', role: 'CTO', portfolio: '#' },
    { url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop', name: 'Emily Rodriguez', role: 'Head of Design', portfolio: '#' },
    { url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop', name: 'David Kim', role: 'Lead Developer', portfolio: '#' },
    { url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop', name: 'Lisa Anderson', role: 'AI Specialist', portfolio: '#' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', name: 'James Wilson', role: 'Product Manager', portfolio: '#' },
  ];

  const visionImages = [
    { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop', title: 'AI Future', description: 'Leading AI innovation' },
    { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop', title: 'Smart Solutions', description: 'Intelligent technology' },
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop', title: 'Global Reach', description: 'Worldwide impact' },
    { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop', title: 'Connected World', description: 'Seamless integration' },
    { url: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=600&h=400&fit=crop', title: 'Future Ready', description: 'Tomorrow\'s technology today' },
  ];

  const growthMilestones = [
    { url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', title: '2018 - Founded', description: 'Started with a vision' },
    { url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop', title: '2019 - First 100 Clients', description: 'Rapid expansion' },
    { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop', title: '2020 - Global Presence', description: 'Reached 50 countries' },
    { url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop', title: '2022 - Industry Leader', description: 'Market recognition' },
    { url: 'https://images.unsplash.com/photo-1523287562758-66c7fc58967f?w=600&h=400&fit=crop', title: '2024 - Innovation Award', description: 'Excellence recognized' },
  ];

  const tabs = [
    {
      icon: Target,
      title: 'Our Mission',
      content:
        'To empower businesses with cutting-edge AI technology that transforms digital experiences through seamless innovation and continuous evolution. We believe in creating solutions that flow naturally with your business needs.',
      images: missionImages,
      type: 'mission'
    },
    {
      icon: Users,
      title: 'Our Team',
      content:
        'A diverse collective of AI specialists, developers, designers, and innovators passionate about pushing the boundaries of technology. Our global team brings together expertise from multiple disciplines to deliver world-class solutions.',
      images: teamMembers,
      type: 'team'
    },
    {
      icon: Rocket,
      title: 'Our Vision',
      content:
        'To lead the future of digital transformation by pioneering AI-powered personalization that adapts, learns, and evolves with every interaction. We envision a world where technology seamlessly integrates into every aspect of business.',
      images: visionImages,
      type: 'vision'
    },
    {
      icon: TrendingUp,
      title: 'Our Growth',
      content:
        'From startup to industry leader, our journey has been marked by continuous innovation and expansion. With presence in 150+ countries and serving 500+ clients, we continue to grow while maintaining our commitment to excellence.',
      images: growthMilestones,
      type: 'growth'
    },
  ];

  return (
    <section
      id="about"
      className={`py-16 sm:py-20 md:py-24 relative overflow-hidden ${
        theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'
      }`}
    >
      <div
        className={`absolute inset-0 ${
          theme === 'dark' ? 'gradient-mesh' : 'gradient-mesh-light'
        }`}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}
          >
            About{' '}
            <span className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}>
              Nano Flows
            </span>
          </h2>
          <p
            className={`text-base sm:text-lg font-exo max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            Pioneering the future of digital innovation through AI-powered solutions and seamless
            user experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
          <div
            className={`rounded-2xl p-6 sm:p-8 backdrop-blur-sm transition-all duration-500 hover:scale-105 ${
              theme === 'dark'
                ? 'bg-dark-card/50 border border-electric-blue/20'
                : 'bg-white/80 shadow-xl'
            }`}
          >
            <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden">
              <div className={`w-full h-full ${
                theme === 'dark' 
                  ? 'bg-gradient-to-br from-electric-blue/20 via-electric-green/10 to-dark-bg' 
                  : 'bg-gradient-to-br from-accent-blue/20 via-accent-red/10 to-gray-100'
              } flex flex-col items-center justify-center p-6`}>
                <div className={`text-5xl sm:text-6xl mb-4 ${
                  theme === 'dark' ? 'text-electric-blue/40' : 'text-accent-red/40'
                }`}>
                  🤖
                </div>
                <h4 className={`font-orbitron font-bold text-xl sm:text-2xl text-center mb-2 ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}>
                  AI-Powered Solutions
                </h4>
                <p className={`text-sm sm:text-base text-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Transforming businesses through intelligent innovation
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3
              className={`text-2xl sm:text-3xl font-orbitron font-bold mb-4 sm:mb-6 ${
                theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
              }`}
            >
              Transforming Ideas Into Reality
            </h3>
            <p
              className={`text-sm sm:text-base font-exo mb-4 leading-relaxed ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Founded on the principle that technology should flow seamlessly with business needs,
              Nano Flows has become a trusted partner for organizations seeking to harness the
              power of AI and digital innovation.
            </p>
            <p
              className={`text-sm sm:text-base font-exo mb-6 leading-relaxed ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Our approach combines cutting-edge technology with human-centered design, ensuring
              every solution we create is both powerful and intuitive. We don't just build products;
              we craft experiences that evolve with your business.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: 'Founded', value: '2018' },
                { label: 'Team Size', value: '200+' },
                { label: 'Projects', value: '1000+' },
                { label: 'Awards', value: '25+' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`p-3 sm:p-4 rounded-lg text-center transition-all duration-300 hover:scale-105 ${
                    theme === 'dark'
                      ? 'bg-dark-lighter border border-electric-blue/20'
                      : 'bg-gray-100'
                  }`}
                >
                  <div
                    className={`text-xl sm:text-2xl font-orbitron font-bold mb-1 ${
                      theme === 'dark' ? 'text-electric-blue' : 'text-accent-blue'
                    }`}
                  >
                    {item.value}
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-exo ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`rounded-2xl p-6 sm:p-8 backdrop-blur-sm ${
            theme === 'dark'
              ? 'bg-dark-card/50 border border-electric-blue/20'
              : 'bg-white/80 shadow-xl'
          }`}
        >
          <nav className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8 justify-center" role="tablist">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  role="tab"
                  aria-selected={activeTab === index}
                  aria-controls={`tabpanel-${index}`}
                  className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-exo font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    activeTab === index
                      ? theme === 'dark'
                        ? 'bg-electric-blue text-black glow-blue scale-105 focus:ring-electric-blue'
                        : 'bg-accent-red text-white glow-red scale-105 focus:ring-accent-red'
                      : theme === 'dark'
                      ? 'bg-dark-lighter text-gray-300 hover:bg-dark-bg focus:ring-electric-blue/50'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-accent-red/50'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="hidden sm:inline">{tab.title}</span>
                  <span className="sm:hidden">{tab.title.split(' ')[1] || tab.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>

          <div 
            id={`tabpanel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="max-w-5xl mx-auto"
          >
            <p
              className={`text-base sm:text-lg font-exo leading-relaxed mb-8 text-center ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              {tabs[activeTab].content}
            </p>

            {/* Scrolling Images Section */}
            <div className="relative">
              <div className="overflow-x-auto pb-4 scrollbar-hide scroll-container">
                <div className="flex gap-4 sm:gap-6 animate-scroll">
                  {tabs[activeTab].type === 'team' ? (
                    // Team members with portfolio links - duplicated for seamless loop
                    [...tabs[activeTab].images, ...tabs[activeTab].images].map((member: any, idx: number) => (
                      <div
                        key={idx}
                        className={`relative group w-64 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                          theme === 'dark' ? 'bg-dark-lighter' : 'bg-white shadow-lg'
                        }`}
                      >
                        <div className="aspect-square overflow-hidden">
                          <img
                            src={member.url}
                            alt={member.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className={`p-4 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
                          <h4 className={`font-orbitron font-bold text-lg mb-1 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                            {member.name}
                          </h4>
                          <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                            {member.role}
                          </p>
                          <a
                            href={member.portfolio}
                            className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                              theme === 'dark' ? 'text-electric-blue hover:text-electric-green' : 'text-accent-red hover:text-red-700'
                            }`}
                          >
                            View Portfolio <ExternalLink size={14} />
                          </a>
                        </div>
                      </div>
                    ))
                  ) : (
                    // Regular images with titles and descriptions - duplicated for seamless loop
                    [...tabs[activeTab].images, ...tabs[activeTab].images].map((img: any, idx: number) => (
                      <div
                        key={idx}
                        className={`relative group w-80 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                          theme === 'dark' ? 'bg-dark-lighter' : 'bg-white shadow-lg'
                        }`}
                      >
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={img.url}
                            alt={img.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className={`absolute inset-0 bg-gradient-to-t ${
                          theme === 'dark' ? 'from-black/90 via-black/50 to-transparent' : 'from-black/80 via-black/40 to-transparent'
                        } opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6`}>
                          <h4 className="text-white font-orbitron font-bold text-xl mb-2">
                            {img.title}
                          </h4>
                          <p className="text-gray-200 text-sm">
                            {img.description}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
