/**
 * Image paths configuration — centralized image references.
 * 
 * HOW TO REPLACE IMAGES:
 * 1. Go to the `public/images/` folder
 * 2. Replace any image file with your own (keep the same filename)
 * 3. The site will automatically use your new image
 * 
 * FOLDER STRUCTURE:
 * public/images/
 * ├── hero/
 * │   └── hero-main.jpg        ← Main hero image (server room / corporate)
 * ├── clients/
 * │   ├── client-1.png          ← Client/partner logo #1
 * │   ├── client-2.png          ← Client/partner logo #2
 * │   ├── client-3.png          ← Client/partner logo #3
 * │   ├── client-4.png          ← Client/partner logo #4
 * │   └── client-5.png          ← Client/partner logo #5
 * ├── capabilities/
 * │   ├── erpnext-mockup.jpg    ← ERPNext system interface screenshot
 * │   └── network-firewall.jpg  ← Network/firewall infrastructure photo
 * └── tech/
 *     └── fortigate-logo.png    ← Fortigate firewall brand logo
 */

const IMAGES = {
  // Hero section
  hero: '/images/hero/hero-main.jpg',
  businessGrowth: '/images/hero/business-growth.png',
  centralizedSystems: '/images/hero/centralized-systems.png',
  consultation: '/images/hero/consultation.png',

  // Client logos strip
  clients: [
    '/images/clients/client-1.png',
    '/images/clients/client-2.png',
    '/images/clients/client-3.png',
    '/images/clients/client-4.png',
    '/images/clients/client-5.png',
  ],

  // Capability section images
  erpnextMockup: '/images/capabilities/erpnext-mockup.jpg',
  networkFirewall: '/images/capabilities/network-firewall.jpg',

  // Technology logos
  fortigateLogo: '/images/tech/fortigate-logo.png',

  // Brand
  logo: '/assets/logo.png',
};

export default IMAGES;
