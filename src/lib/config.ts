export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'LoveCalc',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://love-calc-mu.vercel.app',
  description: 'Free love & relationship tools: zodiac compatibility calculator, love language quiz, couple name combiner, date idea generator, anniversary calculator, and more.',
  adsensePublisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || '',
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
};
