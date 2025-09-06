import React from "react";

const FireworksIllustration = () => {
  return (
    <div className="relative w-full h-96 lg:h-[500px] flex items-center justify-center">
      {/* Main crackers display */}
      <div className="relative z-10 flex items-end justify-center space-x-4 animate-float">
        {/* Large cylinder cracker */}
        <div className="relative">
          <div className="w-16 h-32 bg-accent rounded-t-full rounded-b-sm shadow-lg border-2 border-accent-foreground/20">
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-firework-gold rounded-full animate-sparkle"></div>
            <div className="absolute top-6 left-2 w-2 h-2 bg-firework-gold rounded-full"></div>
            <div className="absolute top-6 right-2 w-2 h-2 bg-firework-gold rounded-full"></div>
          </div>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-6 bg-firework-secondary"></div>
        </div>

        {/* Medium crackers */}
        <div className="w-12 h-24 bg-firework-primary rounded-t-full rounded-b-sm shadow-lg border-2 border-firework-secondary/30">
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-firework-gold rounded-full animate-sparkle"></div>
        </div>

        {/* Small crackers bundle */}
        <div className="flex flex-col space-y-2">
          <div className="w-8 h-16 bg-accent rounded-t-full rounded-b-sm shadow-md border border-accent-foreground/20"></div>
          <div className="w-8 h-12 bg-firework-primary rounded-t-full rounded-b-sm shadow-md"></div>
        </div>

        {/* Large barrel cracker */}
        <div className="relative">
          <div className="w-20 h-28 bg-accent rounded-lg shadow-xl border-2 border-accent-foreground/20">
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-firework-gold rounded-full animate-sparkle"></div>
            <div className="absolute top-8 left-3 w-3 h-3 bg-firework-gold rounded-full"></div>
            <div className="absolute top-8 right-3 w-3 h-3 bg-firework-gold rounded-full"></div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-firework-gold rounded-full"></div>
          </div>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-6 bg-firework-secondary"></div>
        </div>

        {/* Rocket cracker */}
        <div className="relative transform rotate-12">
          <div className="w-6 h-20 bg-gradient-fireworks rounded-t-full rounded-b-sm shadow-lg">
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-firework-gold rounded-full animate-sparkle"></div>
          </div>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-firework-gold/30 rounded-full blur-sm animate-pulse"></div>
        </div>

        {/* String of small crackers */}
        <div className="flex flex-col space-y-1">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-4 h-6 bg-firework-secondary rounded-full shadow-sm"></div>
          ))}
        </div>
      </div>

      {/* Sparkle effects around crackers */}
      <div className="absolute top-16 left-16 w-2 h-2 bg-firework-gold rounded-full animate-sparkle"></div>
      <div className="absolute top-32 right-12 w-1 h-1 bg-firework-accent rounded-full animate-pulse"></div>
      <div className="absolute bottom-24 left-8 w-3 h-3 bg-firework-primary rounded-full animate-sparkle"></div>
      <div className="absolute bottom-32 right-16 w-2 h-2 bg-firework-gold rounded-full animate-pulse"></div>
      <div className="absolute top-48 left-32 w-1 h-1 bg-firework-secondary rounded-full animate-sparkle"></div>
      
      {/* Explosion effects */}
      <div className="absolute top-8 right-8 animate-fireworks">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 bg-firework-gold/20 rounded-full blur-md"></div>
          <div className="absolute top-0 left-1/2 w-1 h-4 bg-firework-gold transform -translate-x-1/2 -rotate-12"></div>
          <div className="absolute bottom-0 right-0 w-1 h-4 bg-firework-accent transform rotate-45"></div>
          <div className="absolute top-1/2 left-0 w-4 h-1 bg-firework-primary transform -translate-y-1/2 rotate-12"></div>
          <div className="absolute top-1/2 right-0 w-4 h-1 bg-firework-secondary transform -translate-y-1/2 -rotate-12"></div>
        </div>
      </div>

      <div className="absolute bottom-8 left-12 animate-fireworks" style={{animationDelay: '1s'}}>
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 bg-firework-accent/20 rounded-full blur-md"></div>
          <div className="absolute top-0 left-1/2 w-1 h-3 bg-firework-accent transform -translate-x-1/2"></div>
          <div className="absolute bottom-0 left-1/2 w-1 h-3 bg-firework-primary transform -translate-x-1/2"></div>
          <div className="absolute top-1/2 left-0 w-3 h-1 bg-firework-gold transform -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-0 w-3 h-1 bg-firework-secondary transform -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default FireworksIllustration;
