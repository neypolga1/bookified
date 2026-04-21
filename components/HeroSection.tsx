import Image from 'next/image'
import Link from 'next/link'

const HeroSection = () => {
  const steps = [
    { number: 1, title: 'Upload PDF', description: 'Add your book file' },
    { number: 2, title: 'AI Processing', description: 'We analyze the content' },
    { number: 3, title: 'Voice Chat', description: 'Discuss with AI' },
  ]

  return (
    <div className="wrapper pt-24 mb-10 md:mb-16">
      <div className="library-hero-card">
        <div className="library-hero-content">
          
          {/* Left Section */}
          <div className="library-hero-text">
            <h1 className="library-hero-title">
              Your Library
            </h1>
            <p className="library-hero-description">
              Convert your books into interactive AI conversations.
              <br />
              Listen, learn, and discuss your favorite reads.
            </p>
            <Link 
              href="/books/new"
              className="library-cta-primary"
            >
              <span>+</span>
              Add new book
            </Link>
          </div>

          {/* Center Section - Illustration */}
          <div className="library-hero-illustration-desktop">
            <Image
              src="/assets/hero-illustration.png"
              alt="Vintage books and globe"
              width={350}
              height={350}
              className="object-contain"
            />
          </div>

          {/* Right Section - Steps Card */}
          <div className="flex-1">
            <div className="library-steps-card">
              {steps.map((step) => (
                <div key={step.number} className="library-step-item mb-6 last:mb-0">
                  <div className="library-step-number">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="library-step-title">
                      {step.title}
                    </h3>
                    <p className="library-step-description">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
