import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Info, Maximize2 } from 'lucide-react';
import SlideLayout from './components/SlideLayout';
import { Theme } from './types';

const TOTAL_SLIDES = 19;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center p-4">
      {/* 16:9 Container */}
      <div className="relative w-full max-w-[1600px] aspect-video bg-white shadow-2xl overflow-hidden">
        
        {/* Render Active Slide */}
        {currentSlide === 1 && <Slide1 />}
        {currentSlide === 2 && <Slide2 />}
        {currentSlide === 3 && <Slide3 />}
        {currentSlide === 4 && <Slide4 />}
        {currentSlide === 5 && <Slide5 />}
        {currentSlide === 6 && <Slide6 />}
        {currentSlide === 7 && <Slide7 />}
        {currentSlide === 8 && <Slide8 />}
        {currentSlide === 9 && <Slide9 />}
        {currentSlide === 10 && <Slide10 />}
        {currentSlide === 11 && <Slide11 />}
        {currentSlide === 12 && <Slide12 />}
        {currentSlide === 13 && <Slide13 />}
        {currentSlide === 14 && <Slide14 />}
        {currentSlide === 15 && <Slide15 />}
        {currentSlide === 16 && <Slide16 />}
        {currentSlide === 17 && <Slide17 />}
        {currentSlide === 18 && <Slide18 />}
        {currentSlide === 19 && <Slide19 />}

        {/* Hover Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-6 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <button onClick={prevSlide} className="p-2 bg-velero-navy text-velero-gold rounded-full hover:bg-velero-burgundy transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextSlide} className="p-2 bg-velero-navy text-velero-gold rounded-full hover:bg-velero-burgundy transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------- SLIDE COMPONENTS ---------------- //

const Slide1 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={1} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center items-center text-center">
      <h1 className="font-aviano-heavy text-7xl md:text-8xl tracking-widest mb-6 text-white">
        VELERO
      </h1>
      <div className="w-24 h-1 bg-velero-gold mb-8"></div>
      <p className="font-aviano-medium text-velero-gold text-2xl tracking-[0.2em] uppercase">
        Brand Voice & Positioning
      </p>
      <div className="mt-16 font-aviano-medium text-white text-xl tracking-widest opacity-80">
        POWER OF PAUSE
      </div>
    </div>
  </SlideLayout>
);

const Slide2 = () => (
  <SlideLayout theme={Theme.Burgundy} pageNumber={2} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center max-w-4xl mx-auto">
      <h2 className="font-aviano-medium text-velero-gold text-lg tracking-widest mb-12 uppercase">
        Brand Essence
      </h2>
      <h3 className="font-aviano-heavy text-5xl leading-tight mb-8">
        Time You Can Actually Feel.
      </h3>
      <div className="font-aviano-body text-2xl md:text-3xl font-light leading-relaxed space-y-8">
        <p>In a world obsessed with speed, Velero rewards depth.</p>
        <p>A pause isn’t a break in the day – it’s a decision: this moment matters.</p>
        <p className="opacity-90">Every Velero cigar is a tool for control: you stop, the world doesn’t — and that’s exactly the point. The pause becomes strategy, not escape.</p>
        <p className="text-velero-gold italic">A moment you can measure not in minutes, but in how different you feel when it ends.</p>
      </div>
    </div>
  </SlideLayout>
);

const Slide3 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={3} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center items-center text-center">
       <h2 className="font-aviano-medium text-velero-gold text-lg tracking-widest mb-6 uppercase">
        Tagline
      </h2>
      <h1 className="font-aviano-heavy text-7xl md:text-9xl tracking-widest text-white leading-none">
        POWER<br/>OF<br/>PAUSE
      </h1>
    </div>
  </SlideLayout>
);

const Slide4 = () => (
  <SlideLayout theme={Theme.White} pageNumber={4} totalPages={TOTAL_SLIDES}>
    <div className="grid grid-cols-12 gap-12 h-full items-center">
      <div className="col-span-4 border-r border-velero-navy/20 h-full flex flex-col justify-center pr-8">
        <h2 className="font-aviano-heavy text-velero-burgundy text-4xl mb-4">BRAND PURPOSE</h2>
      </div>
      <div className="col-span-8 flex flex-col space-y-12">
        <div>
          <span className="font-aviano-medium text-velero-gold text-sm tracking-widest uppercase block mb-2">Short</span>
          <p className="font-aviano-body text-2xl text-velero-navy leading-relaxed">
            We turn the pause into a powerful ritual – a calm, intentional moment that gives people back control over their time.
          </p>
        </div>
        <div>
          <span className="font-aviano-medium text-velero-gold text-sm tracking-widest uppercase block mb-2">Long</span>
          <p className="font-aviano-body text-xl text-velero-navy/80 leading-relaxed mb-4">
            Velero exists for people who refuse to let the world’s pace dictate their own.
          </p>
          <p className="font-aviano-body text-xl text-velero-navy/80 leading-relaxed mb-4">
            We transform the simple act of having a cigar into a clear statement: I decide when to push and when to pause.
          </p>
          <p className="font-aviano-body text-xl text-velero-navy/80 leading-relaxed">
            Through precise, hand-crafted blends, we don’t just make cigars – we create anchors in the day. Moments that remind you why you work this hard, who you’re becoming, and what actually matters when everything else quiets down.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide5 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={5} totalPages={TOTAL_SLIDES}>
     <div className="grid grid-cols-2 gap-16 h-full items-center">
        <div>
          <h2 className="font-aviano-heavy text-white text-4xl mb-12">THE PROBLEM WE SOLVE</h2>
          <div className="space-y-8 font-aviano-body text-xl text-gray-300">
            <p className="text-2xl text-white">Most people don’t pause – they scroll.</p>
            <div className="pl-6 border-l border-velero-gold/30">
              <p>Cigars today have either become:</p>
              <ul className="list-none space-y-2 mt-2">
                <li>trapped in heritage and clichés, or</li>
                <li>loud status symbols with no real soul.</li>
              </ul>
            </div>
            <p className="text-velero-gold">The result?</p>
            <p>Moments that should feel meaningful end up feeling generic.</p>
          </div>
        </div>
        <div className="bg-velero-burgundy p-10 h-full flex items-center">
          <p className="font-aviano-body text-2xl leading-relaxed text-white">
            Velero solves this by making the pause intentional, modern and emotionally sharp – not just “smoking a cigar”, but choosing a moment that feels like you.
          </p>
        </div>
     </div>
  </SlideLayout>
);

const Slide6 = () => (
  <SlideLayout theme={Theme.White} pageNumber={6} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col">
      <h2 className="font-aviano-heavy text-velero-burgundy text-4xl mb-12">TARGET AUDIENCE</h2>
      
      <div className="grid grid-cols-2 gap-12 flex-grow">
        <div className="bg-gray-50 p-8 border-t-4 border-velero-burgundy">
          <p className="font-aviano-medium text-velero-burgundy mb-6 uppercase tracking-widest text-sm">Velero is for</p>
          <ul className="space-y-6 font-aviano-body text-xl text-velero-navy">
            <li>Overworked achievers who want a clear line between “on” and “off”.</li>
            <li>Conscious hedonists who care about quality, not quantity.</li>
            <li>Culturally curious moderns who love ritual but hate pretension.</li>
          </ul>
          <p className="mt-8 pt-6 border-t border-gray-200 font-aviano-body italic text-velero-navy/70">
            They crave stillness with meaning: a ritual that feels grounded and fully theirs – not something they perform.
          </p>
        </div>
        
        <div className="p-8 opacity-60">
           <p className="font-aviano-medium text-velero-navy mb-6 uppercase tracking-widest text-sm">We are not for</p>
           <ul className="space-y-6 font-aviano-body text-xl text-velero-navy">
             <li>People who rush through everything, including their cigar.</li>
             <li>Anyone who treats cigars as a prop more than a ritual.</li>
           </ul>
           <div className="mt-12">
             <p className="font-aviano-heavy text-2xl text-velero-navy">
               We’re not for everyone. On purpose. <br/>Not everyone is for us, either.
             </p>
           </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide7 = () => (
  <SlideLayout theme={Theme.Burgundy} pageNumber={7} totalPages={TOTAL_SLIDES}>
    <div className="grid grid-cols-12 gap-8 h-full">
      <div className="col-span-5 flex flex-col justify-center border-r border-velero-gold/20 pr-8">
        <h2 className="font-aviano-heavy text-velero-gold text-5xl mb-6 leading-tight">BRAND PERSONALITY</h2>
        <div className="h-1 w-12 bg-white mb-6"></div>
        <p className="font-aviano-body text-2xl text-white">Archetype</p>
        <p className="font-aviano-body text-xl text-white/80 mt-2">
          A blend of The Sage and The Caregiver, with a modern, understated Creator edge.
        </p>
      </div>
      <div className="col-span-7 flex flex-col justify-center pl-8">
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div className="space-y-2">
            <div className="w-2 h-2 bg-velero-gold mb-2"></div>
            <p className="font-aviano-medium text-white tracking-widest uppercase">Warm, grounding, steady</p>
          </div>
           <div className="space-y-2">
            <div className="w-2 h-2 bg-velero-gold mb-2"></div>
            <p className="font-aviano-medium text-white tracking-widest uppercase">Calmly confident, never loud</p>
          </div>
           <div className="space-y-2">
            <div className="w-2 h-2 bg-velero-gold mb-2"></div>
            <p className="font-aviano-medium text-white tracking-widest uppercase">Practical, not philosophical</p>
          </div>
           <div className="space-y-2">
            <div className="w-2 h-2 bg-velero-gold mb-2"></div>
            <p className="font-aviano-medium text-white tracking-widest uppercase">Here to guide you back to yourself, not show off what we know</p>
          </div>
        </div>
        <p className="font-aviano-body text-xl text-white/90 leading-relaxed border-t border-velero-gold/20 pt-8">
          Personality dictates everything: our tone, visuals, and rituals feel like a friend who always knows when it’s time to slow down – and never makes a big speech about it.
        </p>
      </div>
    </div>
  </SlideLayout>
);

const Slide8 = () => (
  <SlideLayout theme={Theme.White} pageNumber={8} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col">
      <h2 className="font-aviano-heavy text-velero-navy text-4xl mb-12">CORE BRAND VALUES (I)</h2>
      <div className="flex-grow flex items-center">
        <div className="border-l-4 border-velero-burgundy pl-12 py-4">
          <h3 className="font-aviano-medium text-3xl text-velero-burgundy mb-6 uppercase tracking-widest">Deliberate Quality</h3>
          <p className="font-aviano-body text-xl text-velero-navy leading-loose max-w-4xl">
            Excellence cannot be rushed or compromised. Every Velero cigar carries dozens of hands, hundreds of decisions, and thousands of details perfected over time. From seed selection in Dominican fields to the final band placement, we choose the harder path because shortcuts show in the smoke.
          </p>
          <p className="font-aviano-medium text-lg text-velero-burgundy mt-8">
            Quality isn't just what we make – it's who we are.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide9 = () => (
  <SlideLayout theme={Theme.White} pageNumber={9} totalPages={TOTAL_SLIDES}>
     <div className="h-full flex flex-col">
      <h2 className="font-aviano-heavy text-velero-navy text-4xl mb-12">CORE BRAND VALUES (II)</h2>
      <div className="grid grid-cols-2 gap-16 flex-grow">
        <div className="flex flex-col justify-start">
           <h3 className="font-aviano-medium text-2xl text-velero-burgundy mb-6 uppercase tracking-widest">Confident Simplicity</h3>
           <p className="font-aviano-body text-lg text-velero-navy leading-relaxed mb-6">
             True sophistication needs no translation. We believe in the power of clarity – in our blends, our communication, and our experience. No unnecessary complications, no pretentious terminology, no barriers to enjoyment.
           </p>
           <p className="font-aviano-body text-lg text-velero-navy/70 italic">
             Velero proves that the most refined pleasures are often the most accessible ones.
           </p>
        </div>
         <div className="flex flex-col justify-start">
           <h3 className="font-aviano-medium text-2xl text-velero-burgundy mb-6 uppercase tracking-widest">Modern Heritage</h3>
           <p className="font-aviano-body text-lg text-velero-navy leading-relaxed mb-6">
             We respect the craft. We refuse the clichés. We honour traditional cigar-making while designing for people who live in 2025, not 1925. Old-world technique. New-world lifestyles.
           </p>
           <p className="font-aviano-body text-lg text-velero-navy/70 italic">
             We’re here to create tomorrow’s classics, not repeat yesterday’s stories.
           </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide10 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={10} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center items-center">
      <h2 className="font-aviano-heavy text-velero-gold text-4xl mb-16 tracking-widest">BRAND POSITIONING</h2>
      
      <div className="grid grid-cols-2 w-full max-w-5xl gap-12">
        <div className="text-right border-r border-velero-gold/30 pr-12">
          <span className="font-aviano-medium text-white/50 text-sm tracking-widest uppercase block mb-4">Short</span>
          <p className="font-aviano-heavy text-2xl text-white leading-relaxed">
            Velero: Premium cigars for people who take their time seriously.
          </p>
        </div>
        <div className="pl-4">
           <span className="font-aviano-medium text-white/50 text-sm tracking-widest uppercase block mb-4">Long</span>
           <p className="font-aviano-body text-xl text-white leading-relaxed mb-6">
             Velero is a premium, hand-rolled cigar built entirely around one idea: the power of pause.
           </p>
           <p className="font-aviano-body text-xl text-white leading-relaxed">
             For people who value presence as much as success, Velero turns a break into an investment in clarity, calm, and better decisions.
           </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide11 = () => (
  <SlideLayout theme={Theme.White} pageNumber={11} totalPages={TOTAL_SLIDES}>
     <div className="h-full flex flex-col">
       <h2 className="font-aviano-heavy text-velero-navy text-4xl mb-8">KEY DIFFERENTIATORS (I)</h2>
       <div className="flex-grow grid grid-cols-2">
         <div className="bg-gray-100 p-12 flex flex-col justify-center">
           <h3 className="font-aviano-medium text-velero-navy/50 mb-8 uppercase tracking-widest">What typical cigar brands offer</h3>
           <ul className="space-y-6">
             <li className="font-aviano-body text-2xl text-velero-navy">Generic “heritage” and long family stories</li>
             <li className="font-aviano-body text-2xl text-velero-navy">Heavy, masculine, old-club aesthetics</li>
             <li className="font-aviano-body text-2xl text-velero-navy">Cigars as status props</li>
           </ul>
         </div>
         <div className="bg-velero-burgundy p-12 flex flex-col justify-center text-white">
            <h3 className="font-aviano-medium text-velero-gold mb-8 uppercase tracking-widest">What Velero offers instead</h3>
            
            <div className="mb-8">
              <h4 className="font-aviano-medium text-xl mb-2">Pause as the product;</h4>
              <p className="font-aviano-body text-white/80">You’re not just buying a cigar, you’re buying a designed moment:</p>
              <ul className="pl-6 mt-2 space-y-1 text-white/80 font-aviano-body italic text-sm">
                <li>the first quiet 20 minutes after a brutal day,</li>
                <li>the slow exhale before a big decision,</li>
                <li>the ritual that marks “I’m done for today.”</li>
              </ul>
            </div>

            <div>
              <h4 className="font-aviano-medium text-xl mb-2">Modern, inclusive luxury</h4>
              <p className="font-aviano-body text-white/80">Our language is simple, our rituals are clear, the door is open — as long as you respect the pause.</p>
            </div>
         </div>
       </div>
     </div>
  </SlideLayout>
);

const Slide12 = () => (
  <SlideLayout theme={Theme.White} pageNumber={12} totalPages={TOTAL_SLIDES}>
     <div className="h-full flex flex-col">
       <h2 className="font-aviano-heavy text-velero-navy text-4xl mb-12">KEY DIFFERENTIATORS (II)</h2>
       
       <div className="grid grid-cols-2 gap-16 items-center flex-grow">
          <div>
            <h3 className="font-aviano-medium text-velero-burgundy text-2xl mb-4 tracking-widest uppercase">Four blends, one philosophy</h3>
            <p className="font-aviano-body text-xl text-velero-navy leading-relaxed mb-2">
              A tight, intentional range – each blend is built for a different type of moment, not a random flavour list;
            </p>
            <p className="font-aviano-medium text-lg text-velero-navy">Less noise, more clarity.</p>
          </div>
          <div>
            <h3 className="font-aviano-medium text-velero-burgundy text-2xl mb-4 tracking-widest uppercase">Specificity, not buzzwords</h3>
            <p className="font-aviano-body text-xl text-velero-navy leading-relaxed">
              We don’t say “high quality”. We show where it grows, how it’s rolled, when to enjoy it, and how it should feel in your body and mind when you’re done.
            </p>
          </div>
       </div>
     </div>
  </SlideLayout>
);

const Slide13 = () => (
  <SlideLayout theme={Theme.Burgundy} pageNumber={13} totalPages={TOTAL_SLIDES}>
     <div className="h-full flex flex-col">
       <div className="flex justify-between items-baseline border-b border-velero-gold/30 pb-6 mb-12">
          <h2 className="font-aviano-heavy text-white text-4xl">TONE OF VOICE</h2>
          <div className="space-x-8 font-aviano-medium text-velero-gold text-sm tracking-widest uppercase">
            <span>Confident</span>
            <span>Approachable</span>
            <span>Genuine</span>
            <span>Inspiring</span>
          </div>
       </div>
       
       <div className="grid grid-cols-3 gap-8 flex-grow">
          <div className="border border-white/10 p-8 flex flex-col justify-between hover:bg-white/5 transition-colors">
            <h3 className="font-aviano-heavy text-2xl text-white mb-4">Clear Confidence</h3>
            <div className="font-aviano-body text-white/80 space-y-2">
              <p>Say it simply, say it well</p>
              <p>No unnecessary complexity</p>
              <p>Sophisticated but approachable</p>
            </div>
          </div>
          <div className="border border-white/10 p-8 flex flex-col justify-between hover:bg-white/5 transition-colors">
            <h3 className="font-aviano-heavy text-2xl text-white mb-4">Warm Authority</h3>
            <div className="font-aviano-body text-white/80 space-y-2">
              <p>Expert without lecturing</p>
              <p>Inviting, not intimidating</p>
              <p>Knowledge shared, not displayed</p>
            </div>
          </div>
          <div className="border border-white/10 p-8 flex flex-col justify-between hover:bg-white/5 transition-colors">
            <h3 className="font-aviano-heavy text-2xl text-white mb-4">Subtle Depth</h3>
            <div className="font-aviano-body text-white/80 space-y-2">
              <p>Layers for those who look</p>
              <p>Stories without forcing them</p>
              <p>Quality speaks for itself</p>
            </div>
          </div>
       </div>
     </div>
  </SlideLayout>
);

const Slide14 = () => (
  <SlideLayout theme={Theme.White} pageNumber={14} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center">
       <h2 className="font-aviano-heavy text-velero-navy text-4xl mb-16 text-center">VOICE EXAMPLES</h2>
       
       <div className="grid grid-cols-2 gap-20 max-w-5xl mx-auto w-full">
          <div>
            <h3 className="font-aviano-medium text-velero-burgundy text-sm tracking-widest uppercase mb-6 border-b border-velero-navy/10 pb-2">Product Description</h3>
            <p className="font-aviano-body text-3xl text-velero-navy leading-normal">
              "Admiral: Connecticut wrapper, Dominican filler. Medium body, complex flavor. For moments that matter."
            </p>
          </div>
          
           <div>
            <h3 className="font-aviano-medium text-velero-burgundy text-sm tracking-widest uppercase mb-6 border-b border-velero-navy/10 pb-2">Brand Communication</h3>
            <p className="font-aviano-body text-3xl text-velero-navy leading-normal">
              "Take your time. The world will wait."
            </p>
          </div>
       </div>
    </div>
  </SlideLayout>
);

const Slide15 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={15} totalPages={TOTAL_SLIDES}>
    <div className="h-full grid grid-cols-12 gap-8 items-center">
      <div className="col-span-4">
         <h2 className="font-aviano-heavy text-velero-gold text-5xl mb-6">BRAND BEHAVIOURS</h2>
      </div>
      <div className="col-span-8 space-y-8 font-aviano-body text-xl text-white">
        <div className="flex gap-6 items-baseline">
          <span className="w-2 h-2 bg-velero-gold flex-shrink-0"></span>
          <p><strong className="font-aviano-medium text-white">Speak plainly</strong> – luxury doesn’t need big words.</p>
        </div>
        <div className="flex gap-6 items-baseline">
          <span className="w-2 h-2 bg-velero-gold flex-shrink-0"></span>
          <p><strong className="font-aviano-medium text-white">Respect the pause</strong> – never rush the experience in our rituals, events, or content.</p>
        </div>
        <div className="flex gap-6 items-baseline">
          <span className="w-2 h-2 bg-velero-gold flex-shrink-0"></span>
          <p><strong className="font-aviano-medium text-white">Show, don’t brag</strong> – let close-ups, stories from the fields, and design details tell the story.</p>
        </div>
        <div className="flex gap-6 items-baseline">
          <span className="w-2 h-2 bg-velero-gold flex-shrink-0"></span>
          <p><strong className="font-aviano-medium text-white">Welcome, but filter</strong> – everyone is welcome who respects time, craft, and calm.</p>
        </div>
        <div className="flex gap-6 items-baseline">
          <span className="w-2 h-2 bg-velero-gold flex-shrink-0"></span>
          <p><strong className="font-aviano-medium text-white">Stay sure of ourselves</strong> – we don’t copy; we set our own pace.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide16 = () => (
  <SlideLayout theme={Theme.Burgundy} pageNumber={16} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col justify-center text-center">
       <h2 className="font-aviano-medium text-velero-gold text-sm tracking-widest uppercase mb-16">Communication Framework: Headline Bank</h2>
       
       <div className="space-y-8 font-aviano-heavy text-4xl md:text-5xl text-white leading-tight">
         <p>Time Well Taken</p>
         <p>The Power of Pause</p>
         <p>Moments worth living for</p>
         <p className="opacity-80 text-3xl md:text-4xl">Let the World Run. You Don’t Have To</p>
         <p className="opacity-80 text-3xl md:text-4xl">When the Day Ends, You Begin</p>
       </div>
    </div>
  </SlideLayout>
);

const Slide17 = () => (
  <SlideLayout theme={Theme.White} pageNumber={17} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col">
       <h2 className="font-aviano-heavy text-velero-navy text-3xl mb-10 uppercase">Product Descriptions</h2>
       
       <div className="grid grid-cols-2 gap-12">
          <div>
            <div className="mb-8">
               <div className="flex justify-between items-baseline border-b border-velero-navy mb-2">
                  <h3 className="font-aviano-medium text-velero-burgundy text-xl">Navegante</h3>
                  <span className="font-aviano-body text-sm text-velero-navy/60">Box Pressed</span>
               </div>
               <p className="font-aviano-body text-lg text-velero-navy italic">
                 "Bold and complex. Notes of coffee, aged wood, and dark fruit. When you want something substantial."
               </p>
            </div>
             <div>
               <div className="flex justify-between items-baseline border-b border-velero-navy mb-2">
                  <h3 className="font-aviano-medium text-velero-burgundy text-xl">Admiral</h3>
                  <span className="font-aviano-body text-sm text-velero-navy/60">Torpedo</span>
               </div>
               <p className="font-aviano-body text-lg text-velero-navy italic">
                 "Smooth and sophisticated. Herbs, toasted nuts, cream. For special occasions."
               </p>
            </div>
          </div>
          
           <div>
            <div className="mb-8">
               <div className="flex justify-between items-baseline border-b border-velero-navy mb-2">
                  <h3 className="font-aviano-medium text-velero-burgundy text-xl">Horizonte</h3>
                  <span className="font-aviano-body text-sm text-velero-navy/60">Robusto</span>
               </div>
               <p className="font-aviano-body text-lg text-velero-navy italic">
                 "Balanced and confident. Leather, coffee, subtle spice. The perfect companion."
               </p>
            </div>
             <div>
               <div className="flex justify-between items-baseline border-b border-velero-navy mb-2">
                  <h3 className="font-aviano-medium text-velero-burgundy text-xl">Marinero</h3>
                  <span className="font-aviano-body text-sm text-velero-navy/60">Toro</span>
               </div>
               <p className="font-aviano-body text-lg text-velero-navy italic">
                 "Rich and layered. Cocoa, nuts, leather. For the times when you can sit, slow down and truly enjoy the pause."
               </p>
            </div>
          </div>
       </div>
    </div>
  </SlideLayout>
);

const Slide18 = () => (
  <SlideLayout theme={Theme.Navy} pageNumber={18} totalPages={TOTAL_SLIDES}>
     <div className="h-full flex flex-col">
       <h2 className="font-aviano-heavy text-white text-4xl mb-12">PRACTICAL APPLICATIONS</h2>
       
       <div className="grid grid-cols-2 gap-12 flex-grow">
          <div className="space-y-10">
             <div>
                <span className="font-aviano-medium text-velero-gold text-xs tracking-widest uppercase block mb-2">Website Introduction</span>
                <p className="font-aviano-body text-lg text-white/90">
                  "Welcome to Velero. We make exceptional cigars for people who appreciate quality and understand that the best moments are the ones you take for yourself."
                </p>
             </div>
             <div>
                <span className="font-aviano-medium text-velero-gold text-xs tracking-widest uppercase block mb-2">Retailer Description</span>
                <p className="font-aviano-body text-lg text-white/90">
                  "Velero – Premium handcrafted cigars from the Dominican Republic. For customers who value quality over quantity, and time over speed."
                </p>
             </div>
             <div>
                <span className="font-aviano-medium text-velero-gold text-xs tracking-widest uppercase block mb-2">Social Media</span>
                <p className="font-aviano-body text-lg text-white/90">
                  "Monday morning. Before the chaos begins. This is your moment."
                </p>
             </div>
             <div>
                <span className="font-aviano-medium text-velero-gold text-xs tracking-widest uppercase block mb-2">Packaging</span>
                <p className="font-aviano-body text-lg text-white/90">
                  "Hand-rolled. Never rushed. Enjoy slowly."
                </p>
             </div>
          </div>
          
          <div className="bg-white/5 p-8 border border-white/10">
            <h3 className="font-aviano-medium text-white mb-6 uppercase tracking-widest text-sm border-b border-white/20 pb-4">Social Media Examples</h3>
            <div className="space-y-6">
              <div>
                <span className="text-velero-gold text-xs uppercase block mb-1">Identity-driven</span>
                <p className="font-aviano-body text-white text-sm">You don’t need more hours. You need 30 minutes that are truly yours. That’s what Velero is for.</p>
              </div>
              <div>
                <span className="text-velero-gold text-xs uppercase block mb-1">Future pacing</span>
                <p className="font-aviano-body text-white text-sm">Picture this: emails closed, phone face-down, first draw in. For the next 25 minutes, nothing needs you. #PowerOfPause</p>
              </div>
              <div>
                <span className="text-velero-gold text-xs uppercase block mb-1">Want &gt; Need</span>
                <p className="font-aviano-body text-white text-sm">You don’t need a cigar. You want a moment that feels like exhale. Light that.</p>
              </div>
            </div>
          </div>
       </div>
     </div>
  </SlideLayout>
);

const Slide19 = () => (
  <SlideLayout theme={Theme.Burgundy} pageNumber={19} totalPages={TOTAL_SLIDES}>
    <div className="h-full flex flex-col relative z-10">
       <div className="absolute top-0 right-0 font-aviano-heavy text-9xl opacity-5 text-velero-gold pointer-events-none">VELERO</div>
       
       <div className="max-w-4xl mx-auto flex flex-col h-full justify-center">
         <h2 className="font-aviano-heavy text-velero-gold text-4xl mb-8 text-center">BRAND STORY</h2>
         
         <div className="columns-2 gap-12 font-aviano-body text-lg text-white leading-relaxed text-justify">
           <p className="mb-4">Velero was created in one simple pause.</p>
           <p className="mb-4">After long days and longer nights, we noticed something: people weren’t really stopping anymore. They were collapsing, scrolling, distracting – but not pausing.</p>
           <p className="mb-4">So we went back to the one ritual that forces you to slow down: a cigar you cannot rush.</p>
           <p className="mb-4">In the Dominican Republic, surrounded by fields, rollers, and time itself, Velero took shape. Not as another “heritage” brand, but as a modern ritual – built for people whose lives move fast but whose standards are high.</p>
           <p className="mb-4">The name ,,Velero’’ carries the idea of water; you choose the direction, but the journey asks you to respect the pace.</p>
           <p className="mb-4">Our role is simple: to craft cigars worthy of someone’s pause – worthy of your pause.</p>
           <p className="mb-4">Your role is simpler: promise to take your time.</p>
         </div>

         <div className="mt-12 text-center pt-8 border-t border-velero-gold/30">
           <p className="font-aviano-medium text-2xl text-white tracking-widest uppercase">Four blends. One philosophy. The power of pause.</p>
         </div>
       </div>
    </div>
  </SlideLayout>
);
