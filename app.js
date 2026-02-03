document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  
    const lenis = new Lenis();
  
    lenis.on("scroll", ScrollTrigger.update);
  
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
  
    gsap.ticker.lagSmoothing(0);
  
    const titleHading = gsap.utils.toArray(".title h1");
    const splits = [];
  
    titleHading.forEach((hading) => {
      const split = new SplitText(hading, { // Usually new SplitText() is safer than .create()
        type: "chars",
        charClass: "char",
      });
      splits.push(split);
  
      split.chars.forEach((char, i) => {
        const charInitialY = i % 2 === 0 ? -150 : 150;
        gsap.set(char, { y: charInitialY });
      });
    });
  
    const title = gsap.utils.toArray(".title");
    
    title.forEach((titleItem, idx) => { // Renamed 'title' to 'titleItem' to avoid naming conflict
      const titleContainer = titleItem.querySelector(".title-container");
      const titleContainerIntialX = idx === 1 ? -100 : 100;
      
      // FIX 1: Use square brackets for array access
      const split = splits[idx]; 
      const charCount = split.chars.length;
  
      ScrollTrigger.create({
        trigger: titleItem,
        start: "top bottom",
        end: "top -25%",
        scrub: 1,
        // markers: true, // Uncomment for debugging
        onUpdate: (self) => {
          const titleContainerX =
            titleContainerIntialX - self.progress * titleContainerIntialX;
          gsap.set(titleContainer, { x: `${titleContainerX}%` });
  
          split.chars.forEach((char, i) => {
              let charStaggerIndex;
              
              // FIX 2: Check 'idx' (section), not 'i' (character)
              if(idx === 1){
                  charStaggerIndex = charCount - 1 - i; // Reverse loop
              }
              else{
                  charStaggerIndex = i;
              }
  
              const charStartDelay = 0.1;
              const charTimeLineSpan = 1 - charStartDelay;
  
              const staggerFactor = Math.min(0.75, charTimeLineSpan * 0.75);
              const delay = charStartDelay + (charStaggerIndex / charCount) * staggerFactor;
  
              const duration = charTimeLineSpan - (staggerFactor * (charCount-1))/charCount;
              const start = delay;
  
              let charProgress = 0;
              if(self.progress >= start){
                  charProgress = Math.min(1, (self.progress - start) / duration);
              }
  
              const charInitialY = i % 2 === 0 ? -150 : 150;
              const charY = charInitialY - charProgress * charInitialY;
              gsap.set(char, { y: charY });
          });
        },
      });
    });
  });