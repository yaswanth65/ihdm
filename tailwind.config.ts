import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        'apple-blue': '#0071E3',
        'apple-blue-secondary': '#2997FF',
        'apple-orange-badge': '#BF4800',
        
        // Text Colors
        'apple-dark': '#1D1D1F',
        'apple-light': '#F5F5F7',
        'apple-white': '#FFFFFF',
        
        // Background Colors
        'apple-bg-light': '#F5F5F7',
        'apple-bg-dark': '#000000',
        'apple-bg-white': '#FFFFFF',
      },
      fontFamily: {
        'sf-display': ['"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        'sf-text': ['"SF Pro Text"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        'helvetica-neue': ['"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // Hero & Section Headings
        'hero-xl': ['56px', { lineHeight: '60px', letterSpacing: '-0.28px', fontWeight: '600' }],
        'hero-bold': ['56px', { lineHeight: '60px', letterSpacing: '-0.28px', fontWeight: '700' }],
        'section-heading': ['54.14px', { lineHeight: '60px', letterSpacing: '-0.28px', fontWeight: '700' }],
        'subheading': ['28px', { lineHeight: '32px', letterSpacing: '0.196px', fontWeight: '400' }],
        
        // Body & Description
        'body-lg': ['23px', { lineHeight: '28px', letterSpacing: '0.216px', fontWeight: '500' }],
        'body-md': ['18px', { lineHeight: '20px', letterSpacing: '0.196px', fontWeight: '400' }],
        
        // Labels & Product Details
        'label': ['17px', { lineHeight: '21px', letterSpacing: '-0.374px', fontWeight: '600' }],
        'product-name': ['17px', { lineHeight: '21px', letterSpacing: '-0.374px', fontWeight: '700' }],
        'product-desc': ['14px', { lineHeight: '18px', letterSpacing: '-0.224px', fontWeight: '400' }],
        'badge': ['12px', { lineHeight: '16px', letterSpacing: '-0.12px', fontWeight: '400' }],
        
        // Button Text
        'button': ['17px', { lineHeight: '20px', letterSpacing: '-0.374px', fontWeight: '400' }],
      },
      spacing: {
        // Layout Spacing
        'container-padding': '90px',
        'card-gap': '20px',
        'button-gap': '14px',
        'section-gap': '64px',
        'element-gap': '12px',
        'card-padding': '30px',
        'small-gap': '2px',
        'content-gap': '16px',
      },
      width: {
        'bg-wide': '3903px',
        'card-wide': '399.98px',
        'card-standard': '312.98px',
        'product-image': '289px',
        'content-max': '1398.94px',
      },
      height: {
        'hero-valentine': '692px',
        'hero-iphone': '787px',
        'carousel-section': '882px',
        'card': '499.98px',
        'product-image': '288px',
      },
      borderRadius: {
        'card': '18px',
        'button': '980px',
      },
      boxShadow: {
        'card': '2px 4px 12px rgba(0, 0, 0, 0.08)',
      },
      minWidth: {
        'card-standard': '312.98px',
        'card-wide': '399.98px',
      },
      maxWidth: {
        'content': '1440px',
      },
      backgroundSize: {
        'cover': 'cover',
      },
      backgroundPosition: {
        'center': 'center',
      },
    },
  },
  plugins: [],
};

export default config;
