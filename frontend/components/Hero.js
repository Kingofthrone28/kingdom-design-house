import React from 'react';
import NextImage from 'next/image';
import styles from '../styles/Hero.module.scss';
import { useSiteData } from '../contexts/SiteDataContext';
import VideoPlayer from './Organisms/VideoPlayer';
import Button from './Atoms/Button';
import InquiryCTA from './InquiryCTA';

const Hero = ({ pageHeadline = null, tagline, ctaLabel = 'Discuss your project' }) => {
  const { getHeroData } = useSiteData();
  const heroData = getHeroData();
  
  // Use page-specific headline or fall back to default
  const { 
    main, 
    sub, 
    subHighlight, 
    highlight 
  } = pageHeadline || heroData.headline;

  return (
    <section className={styles.hero}>
      <div className={styles.hero__video}>
        <VideoPlayer
          src="/videos/kdh_promo.mp4"
          autoplay
          loop
          muted
          controls={false}
          showOverlay={false}
          showLoading={false}
          width="100%"
          height="100%"
        />
      </div>

      <div className={styles.hero__overlay} />

      <div className={styles.hero__container}>
        {/* Logo */}
        <div className={styles.hero__logo}>
          <div className={styles.hero__logo__image}>
            <NextImage 
              src="/images/kdh_logo.svg" 
              alt="Kingdom Design House" 
              width={350} 
              height={350}
              priority
            />
          </div>
        </div>  

        {/* Tagline */}
        <p className={styles.hero__tagline}>
          {tagline || <>Based in Freeport, Nassau County. <span className={styles.hero__headline__highlight}>Websites, business applications and AI assistants for Long Island and NYC businesses.</span></>}
        </p>

        {/* Main Headline */}
        <div className={styles.hero__headline}>
          <h1 className={styles.hero__headline__main}>
            {main} {''}
            <span className={styles.hero__headline__highlight}>{highlight}</span>
            <br />
            {sub} {''}
            <span className={styles.hero__headline__highlight}>{subHighlight}</span>
          </h1>
        </div>
        <InquiryCTA cta="hero" label={ctaLabel} starter="I would like to discuss a website, business application, or AI automation project." />
      </div>

      {/* Diagonal Separator */}
      <div className={styles.hero__separator}/>
    </section>
  );
};

export default Hero;
