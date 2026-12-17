'use client'

import { portfolioCategories, type PortfolioVideo } from '@/lib/portfolio-videos'
import { VideoReelShowcase } from '@/components/video-reel-showcase'

interface PortfolioVideoShowcaseProps {
  videos: PortfolioVideo[]
}

export function PortfolioVideoShowcase({ videos }: PortfolioVideoShowcaseProps) {
  return (
    <VideoReelShowcase
      videos={videos}
      categories={portfolioCategories}
      heading="Studio Video Showcase"
      gridVariant="featured-3"
      sectionId="gallery"
      ctaLabel="Request Similar Design"
    />
  )
}
