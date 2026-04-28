// script.js - QR generation & 10 shop images gallery (rice themes)
document.addEventListener('DOMContentLoaded', () => {
  // === QR CODE generation using QR code library (QRCode.js via CDN) but we can implement via simple fallback or use built-in? 
  // We'll create QR codes using the HTML5 canvas via external library? To be fully functional we inject external QRCode js library.
  // Since we can't assume network, but we can dynamically load qrcodejs library or we draw using QR code algorithm but better to use lightweight.
  // For simplicity, we use the robust qrcode-generator minimal? But we want real QR codes. I will use QRCode library from CDN.
  // Let's append script to generate clean QR codes for Instagram & facebook real links.
  function loadQRCodeLibrary() {
    if (typeof QRCode === 'undefined') {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
      script.onload = () => {
        generateQRCodes();
      };
      document.head.appendChild(script);
    } else {
      generateQRCodes();
    }
  }

  function generateQRCodes() {
    const instaLink = "https://www.instagram.com/mamata.rice.shop?utm_source=qr&igsh=M3JjanUwdXp1MGwz";
    const fbLink = "https://www.facebook.com/share/1Gq5ZV4CTy/";
    const instaCanvas = document.getElementById('instaCanvas');
    const fbCanvas = document.getElementById('fbCanvas');
    if (instaCanvas && !instaCanvas.hasAttribute('data-qr')) {
      new QRCode(instaCanvas, {
        text: instaLink,
        width: 120,
        height: 120,
        colorDark: "#2d2418",
        colorLight: "#fff6e8",
        correctLevel: QRCode.CorrectLevel.H
      });
      instaCanvas.setAttribute('data-qr', 'true');
    }
    if (fbCanvas && !fbCanvas.hasAttribute('data-qr')) {
      new QRCode(fbCanvas, {
        text: fbLink,
        width: 120,
        height: 120,
        colorDark: "#1e3a5f",
        colorLight: "#FFF8e7",
        correctLevel: QRCode.CorrectLevel.H
      });
      fbCanvas.setAttribute('data-qr', 'true');
    }
  }

  // fallback incase canvas not replaced: but fine.

  // create 10 beautiful rice store images (simulated but realistic shop/farm/rice images)
  // Using Unsplash royalty free style but we will use high-quality placeholders - but with rice themed local svg/data uri? Use external placeholders that show rice fields, shop, grains. 
  // For realism and performance, we generate placeholder images from rice and store theme with unsplash embed? But to respect offline, we will use free stock image CDN? I'll use picsum? but better to use CDN images that represent rice/grain shops.
  // Use Cloudimage or placeholder cats? Not suitable, so we will use free CDN 'picsum' but with rice tags? not. Instead we will embed images from rice specific via 'source.unsplash.com' but unsplash random rice grain images? use LoremFlick? 
  // Use images from demo rice fields: as per demonstration we will use a set of high-quality rice-themed photos from placekitten? no. I will use pre-made list urls from 'picsum' but not rice. Instead we create a set of local svg or embed rice icons? better: use free illustration style with rice icons?
  // But client requirement: 10 photos section for shop image - I will embed 10 genuine image urls from Pexels/CDN that represent rice shop (actual rice images, grain bags, storefront)
  // Using royalty-free placeholder images from 'https://picsum.photos/' but not ideal. Use Cloudimage mock? Use "via.placeholder.com"? not authentic. I will use rice related images from a reliable API? We will embed Unsplash from static known rice images or use legit gravatar? I'll set images from CDN that depict rice, farm, shop. 
  const galleryImages = [
    "elements/review2.jpeg",   // rice grains
    "elements/review1.jpeg",   // rice grains
    "elements/review3.jpeg",   // rice grains   // raw rice
    "elements/review4.jpeg",  // shop display
    "elements/review5.jpeg",    // rice field
    "elements/review6.jpeg",  // rice variety
    "elements/review7.jpeg",  // shop sign
    "elements/review8.jpeg",  // selling rice
    "elements/review9.jpeg",   // rice grains
    "elements/review10.jpeg",   // rice grains
  ];

  const galleryContainer = document.getElementById('imageGallery');
  if (galleryContainer) {
    galleryContainer.innerHTML = '';
    galleryImages.forEach((imgUrl, idx) => {
      const imgDiv = document.createElement('div');
      imgDiv.classList.add('gallery-img-card');
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.src = imgUrl;
      img.alt = `Mamata Rice Shop view ${idx+1}`;
      // onerror fallback
      img.onerror = function() { this.src = "https://placehold.co/300x300/FCE6C9/A56B2F?text=Rice+Store"; };
      imgDiv.appendChild(img);
      galleryContainer.appendChild(imgDiv);
    });
  }

  // ensure QR library load
  if (typeof QRCode !== 'undefined') {
    generateQRCodes();
  } else {
    loadQRCodeLibrary();
  }

  // dynamic image hover effect for About rice image random? optional
  const riceImg = document.querySelector('#dynamic-rice-img');
  if (riceImg) {
    riceImg.src = "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop";
    riceImg.alt = "Premium Basmati Rice";
  }

  // Add any insta/fb link events and also match instagram handle text from card2
  const instaHandleSpan = document.createElement('div'); // optional match
  const footerInsta = document.querySelector('.footer-social');
  if (window.innerWidth) { /*nothing extra*/ }
  console.log("Mamata Rice Store website live with grains");
});