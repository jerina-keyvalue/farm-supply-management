import Navigation from './Navigation';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  backHref?: string;
}

export default function Layout({ 
  children, 
  title, 
  subtitle, 
  showBackButton, 
  backHref 
}: LayoutProps) {
  return (
    <div className="min-h-screen farm-pattern">
      <div className="flex">
        {/* Left Navigation */}
        <Navigation />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header 
            title={title}
            subtitle={subtitle}
            showBackButton={showBackButton}
            backHref={backHref}
          />
          
          {/* Page Content */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
