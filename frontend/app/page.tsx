import React from 'react';
import Link from 'next/link';
import Card from './components/ui/Card';
import Button from './components/ui/Button';
import { 
  HiChatBubbleLeftRight, 
  HiMagnifyingGlass, 
  HiFolder, 
  HiBolt 
} from 'react-icons/hi2';

export default function HomePage() {
  const features = [
    {
      icon: <HiChatBubbleLeftRight className="w-8 h-8" />,
      title: 'Intelligent Chat',
      description: 'Engage in meaningful conversations with AI-powered responses',
    },
    {
      icon: <HiMagnifyingGlass className="w-8 h-8" />,
      title: 'Smart Search',
      description: 'Find information quickly across all your conversations and files',
    },
    {
      icon: <HiFolder className="w-8 h-8" />,
      title: 'File Upload',
      description: 'Upload and manage documents for enhanced context',
    },
    {
      icon: <HiBolt className="w-8 h-8" />,
      title: 'Real-time',
      description: 'Instant responses and live updates for seamless communication',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-[70vh] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Welcome to{' '}
            <span className="text-primary">ChatApp</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Your intelligent companion for conversations, search, and file management. 
            Experience seamless communication with AI-powered features.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/chat">
              <Button size="lg" variant="primary">
                Start Chatting
              </Button>
            </Link>
            <Link href="/search">
              <Button variant="outline" size="lg">
                Explore Search
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for intelligent communication and organization
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users who are already experiencing the future of communication
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/chat">
              <Button size="lg" variant="primary">
                Try Chat Now
              </Button>
            </Link>
            <Link href="/upload">
              <Button variant="secondary" size="lg">
                Upload Files
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Powered By Bar */}
      <section className="py-8 px-4 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span>Powered by</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center" >
                <img src="weaviate-logo.png" alt="Weaviate" className="p-1" />
              </div>
              <span className="font-medium">Weaviate</span>
            </div>
            <span>and made with</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
              <img src="oneshot-logo.png" alt="Weaviate" className="p-1" />
              </div>
              <span className="font-medium">OneShot</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 ChatApp. Built with Next.js, Tailwind CSS, and DaisyUI.
          </p>
        </div>
      </footer>
    </div>
  );
}
