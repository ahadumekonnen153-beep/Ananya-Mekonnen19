document.addEventListener('DOMContentLoaded', () => {
  // Configuration: Update IMAGE_BASE_PATH if your images are in a different directory
  const IMAGE_BASE_PATH = 'images/'; // e.g., 'assets/images/' or 'https://your-site.com/images/'
  const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x300?text=Image+Not+Found';

  // List of images based on provided HTML
  const IMAGE_LIST = [
    { filename: 'spider-1.jpeg', alt: 'Spider-Man Swinging City', download: 'spider-man-swinging-city.jpeg' },
    { filename: 'spider-2.jpeg', alt: 'Spider-Man Night Skyline', download: 'spider-man-night-skyline.jpeg' },
    { filename: 'spider-3.jpg', alt: 'Spider-Man Web Action', download: 'spider-man-web-action.jpg' },
    { filename: 'spider-4.jpg', alt: 'Spider-Man Cityscape', download: 'spider-man-cityscape.jpg' },
    { filename: 'spider-5.png', alt: 'Spider-Man Comic Style', download: 'spider-man-comic-style.png' },
    { filename: 'spider-6.jpg', alt: 'Spider-Man Urban Adventure', download: 'spider-man-urban-adventure.jpg' },
    { filename: 'spider-7.png', alt: 'Spider-Man Logo Art', download: 'spider-man-logo-art.png' },
    { filename: 'spider-8.jpg', alt: 'Spider-Man Battle Scene', download: 'spider-man-battle-scene.jpg' },
    { filename: 'spider-9.jpg', alt: 'Spider-Man Rooftop', download: 'spider-man-rooftop.jpg' },
    { filename: 'spider-10.jpg', alt: 'Spider-Man Sunset Swing', download: 'spider-man-sunset-swing.jpg' },
    { filename: 'spider-11.jpg', alt: 'Spider-Man City Night', download: 'spider-man-city-night.jpg' },
    { filename: 'spider-13.png', alt: 'Spider-Man Animated Style', download: 'spider-man-animated-style.png' },
    { filename: 'spider-14.jpg', alt: 'Spider-Man Skyline Pose', download: 'spider-man-skyline-pose.jpg' },
    { filename: 'spider-17.jpg', alt: 'Spider-Man Action Shot', download: 'spider-man-action-shot.jpg' },
    { filename: 'spider-18.jpg', alt: 'Spider-Man City Swing', download: 'spider-man-city-swing.jpg' },
    { filename: 'spider-19.jpg', alt: 'Spider-Man Hero Pose', download: 'spider-man-hero-pose.jpg' },
    { filename: 'spider-20.png', alt: 'Spider-Man Digital Art', download: 'spider-man-digital-art.png' },
    { filename: 'spider-21.png', alt: 'Spider-Man Minimalist', download: 'spider-man-minimalist.png' },
    { filename: 'spider-22.jpg', alt: 'Spider-Man Night City', download: 'spider-man-night-city.jpg' },
    { filename: 'spider-23.jpg', alt: 'Spider-Man Urban Swing', download: 'spider-man-urban-swing.jpg' },
    { filename: 'spider-24.jpg', alt: 'Spider-Man Cityscape Night', download: 'spider-man-cityscape-night.jpg' },
    { filename: 'spider-25.jpeg', alt: 'Spider-Man Web Swing', download: 'spider-man-web-swing.jpeg' },
    { filename: 'spider-26.jpg', alt: 'Spider-Man Skyscraper', download: 'spider-man-skyscraper.jpg' },
    { filename: 'spider-27.jpeg', alt: 'Spider-Man City Action', download: 'spider-man-city-action.jpeg' },
    { filename: 'spider-28.jpg', alt: 'Spider-Man Dynamic Pose', download: 'spider-man-dynamic-pose.jpg' },
    { filename: 'spider-29.jpg', alt: 'Spider-Man City Lights', download: 'spider-man-city-lights.jpg' },
    { filename: 'spider-30.jpg', alt: 'Spider-Man Night Swing', download: 'spider-man-night-swing.jpg' },
    { filename: 'spider-31.jpg', alt: 'Spider-Man Urban Scene', download: 'spider-man-urban-scene.jpg' },
    { filename: 'spider-33.jpg', alt: 'Spider-Man Cityscape Action', download: 'spider-man-cityscape-action.jpg' },
    { filename: 'spider-34.jpg', alt: 'Spider-Man Skyline Night', download: 'spider-man-skyline-night.jpg' },
    { filename: 'spider-35.jpg', alt: 'Spider-Man Heroic Stance', download: 'spider-man-heroic-stance.jpg' },
    { filename: 'spider-37.jpg', alt: 'Spider-Man Web Art', download: 'spider-man-web-art.jpg' },
    { filename: 'spider-38.jpeg', alt: 'Spider-Man City Adventure', download: 'spider-man-city-adventure.jpeg' },
    { filename: 'spider-39.jpg', alt: 'Spider-Man Night Patrol', download: 'spider-man-night-patrol.jpg' },
    { filename: 'spider-40.jpeg', alt: 'Spider-Man Action Swing', download: 'spider-man-action-swing.jpeg' },
    { filename: 'spider-41.jpg', alt: 'Spider-Man Urban Night', download: 'spider-man-urban-night.jpg' },
    { filename: 'spider-42.jpg', alt: 'Spider-Man Cityscape Swing', download: 'spider-man-cityscape-swing.jpg' },
    { filename: 'spider-43.png', alt: 'Spider-Man Stylized Art', download: 'spider-man-stylized-art.png' },
    { filename: 'spider-44.jpg', alt: 'Spider-Man Night Action', download: 'spider-man-night-action.jpg' },
    { filename: 'spider-45.jpg', alt: 'Spider-Man Sky Swing', download: 'spider-man-sky-swing.jpg' },
    { filename: 'spider-46.jpg', alt: 'Spider-Man City Patrol', download: 'spider-man-city-patrol.jpg' },
    { filename: 'spider-47.jpg', alt: 'Spider-Man Web Pose', download: 'spider-man-web-pose.jpg' }
  ];

  const gallery = document.getElementById('gallery');
  const loadingOverlay = document.getElementById('loading-overlay');
  const progressBar = document.querySelector('.progress');
  const progressText = document.querySelector('.progress-text');
  const errorMessage = document.getElementById('error-message');
  const showAllBtn = document.getElementById('show-all');
  const showJpgBtn = document.getElementById('show-jpg');
  const showPngBtn = document.getElementById('show-png');
  const searchInput = document.getElementById('search-input');
  const downloadAllBtn = document.getElementById('download-all');
  const backToTopBtn = document.querySelector('.back-to-top');

  // Check if an image exists
  async function checkImage(url) {
    try {
      const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      return response.ok;
    } catch (error) {
      console.warn(`Failed to check image: ${url}`, error);
      return false;
    }
  }

  // Create image box
  function createImageBox(src, alt, filename) {
    const div = document.createElement('div');
    div.className = 'image-box';
    div.innerHTML = `
      <a href="${src}" class="lightbox">
        <img src="${src}" alt="${alt}" loading="lazy">
        <div class="overlay">View</div>
      </a>
      <a href="${src}" download="${filename}" class="download-btn"><i class="fas fa-download"></i> Download</a>
    `;
    return div;
  }

  // Load images dynamically
  async function loadImages() {
    loadingOverlay.style.display = 'flex';
    progressBar.style.width = '0%';
    progressText.textContent = '0%';
    gallery.innerHTML = '';
    errorMessage.style.display = 'none';

    const validImages = [];
    let imagesFound = 0;

    // Test image paths
    const imagePromises = IMAGE_LIST.map(async (image, index) => {
      const src = `${IMAGE_BASE_PATH}${image.filename}`;
      const isValid = await checkImage(src);
      const progressPercent = Math.floor(((index + 1) / IMAGE_LIST.length) * 100);
      progressBar.style.width = `${progressPercent}%`;
      progressText.textContent = `${progressPercent}%`;

      if (isValid) {
        return { src, alt: image.alt, filename: image.download };
      }
      console.warn(`Image not found: ${src}`);
      return null;
    });

    // Resolve all image checks
    const results = await Promise.all(imagePromises);
    results.forEach(image => {
      if (image) {
        validImages.push(image);
        const imageBox = createImageBox(image.src, image.alt, image.filename);
        gallery.appendChild(imageBox);
        imagesFound++;
      }
    });

    // Handle case where no images are found
    if (imagesFound === 0) {
      errorMessage.style.display = 'block';
      const placeholder = {
        src: PLACEHOLDER_IMAGE,
        alt: 'Spider-Man Placeholder',
        filename: 'spider-man-placeholder.jpg'
      };
      validImages.push(placeholder);
      const imageBox = createImageBox(placeholder.src, placeholder.alt, placeholder.filename);
      gallery.appendChild(imageBox);
    }

    // Initialize SimpleLightbox
    const lightbox = new SimpleLightbox('a.lightbox', {
      captions: true,
      captionSelector: 'img',
      captionType: 'attr',
      captionsData: 'alt',
      captionPosition: 'bottom',
      animationSpeed: 300,
      fadeSpeed: 300,
      doubleTapZoom: 2,
      scrollZoom: false,
      closeText: '×',
      docClose: true,
      swipeClose: true,
      alertError: false,
      history: true,
      throttleInterval: 0,
      disableScroll: true,
      disableRightClick: false
    });

    lightbox.on('error.simplelightbox', (e) => {
      console.error('SimpleLightbox error:', e);
    });

    // Hide loading overlay
    setTimeout(() => {
      loadingOverlay.style.display = 'none';
      progressText.textContent = '0%';
    }, 500);

    return validImages;
  }

  // Initialize gallery
  let validImages = [];
  loadImages().then(images => {
    validImages = images;
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeIn 0.5s ease-out forwards';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    document.querySelectorAll('.image-box').forEach(box => observer.observe(box));
  }).catch(error => {
    console.error('Error loading images:', error);
    errorMessage.style.display = 'block';
    loadingOverlay.style.display = 'none';
  });

  // Scroll event for back to top button
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Back to top functionality
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll down button
  document.querySelector('.scroll-down').addEventListener('click', () => {
    gallery.scrollIntoView({ behavior: 'smooth' });
  });

  // Single image download
  document.addEventListener('click', async (e) => {
    if (e.target.closest('.download-btn')) {
      e.preventDefault();
      const btn = e.target.closest('.download-btn');
      const url = btn.getAttribute('href');
      const filename = btn.getAttribute('download');

      loadingOverlay.style.display = 'flex';
      progressBar.style.width = '0%';
      progressText.textContent = '0%';

      try {
        let progress = 0;
        const progressInterval = setInterval(() => {
          progress += 5;
          progressBar.style.width = `${progress}%`;
          progressText.textContent = `${progress}%`;
          if (progress >= 90) clearInterval(progressInterval);
        }, 100);

        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        progressBar.style.width = '100%';
        progressText.textContent = '100%';

        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();

        window.URL.revokeObjectURL(blobUrl);
        document.body.removeChild(a);

        btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-download"></i> Download';
        }, 2000);
      } catch (error) {
        console.error('Download failed:', error);
        btn.innerHTML = '<i class="fas fa-times"></i> Failed';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-download"></i> Download';
        }, 2000);
        alert('Download failed. Please check the image path or try again.');
      } finally {
        setTimeout(() => {
          loadingOverlay.style.display = 'none';
          progressText.textContent = '0%';
        }, 500);
      }
    }
  });

  // Download all images as a zip
  downloadAllBtn.addEventListener('click', async () => {
    loadingOverlay.style.display = 'flex';
    progressBar.style.width = '0%';
    progressText.textContent = '0%';

    try {
      const zip = new JSZip();
      const imgFolder = zip.folder('spider-man-wallpapers');
      const imageBoxes = document.querySelectorAll('.image-box:not([style*="display: none"])');

      if (imageBoxes.length === 0) {
        throw new Error('No images to download. Please check your filters.');
      }

      document.querySelector('.loading-text').textContent = `Preparing ${imageBoxes.length} wallpapers...`;

      const downloadPromises = Array.from(imageBoxes).map(async (box, index) => {
        const downloadBtn = box.querySelector('.download-btn');
        const url = downloadBtn.getAttribute('href');
        const filename = downloadBtn.getAttribute('download');

        const progressPercent = Math.floor((index / imageBoxes.length) * 100);
        progressBar.style.width = `${progressPercent}%`;
        progressText.textContent = `${progressPercent}%`;
        document.querySelector('.loading-text').textContent = `Downloading ${index + 1} of ${imageBoxes.length}...`;

        try {
          const response = await fetch(url);
          if (!response.ok) return null;
          const blob = await response.blob();
          return { blob, filename };
        } catch (error) {
          console.error(`Error downloading ${filename}:`, error);
          return null;
        }
      });

      const downloadedFiles = await Promise.all(downloadPromises);
      downloadedFiles.forEach(file => {
        if (file) {
          imgFolder.file(file.filename, file.blob);
        }
      });

      progressBar.style.width = '95%';
      progressText.textContent = '95%';
      document.querySelector('.loading-text').textContent = 'Creating archive...';

      const content = await zip.generateAsync({ type: 'blob' }, metadata => {
        progressBar.style.width = `${Math.floor(metadata.percent)}%`;
        progressText.textContent = `${Math.floor(metadata.percent)}%`;
      });

      saveAs(content, 'spider-man-wallpapers.zip');

      downloadAllBtn.innerHTML = '<i class="fas fa-check"></i> Download Complete!';
      setTimeout(() => {
        downloadAllBtn.innerHTML = '<i class="fas fa-file-archive"></i> Download All';
      }, 3000);
    } catch (error) {
      console.error('Batch download failed:', error);
      downloadAllBtn.innerHTML = '<i class="fas fa-times"></i> Failed';
      setTimeout(() => {
        downloadAllBtn.innerHTML = '<i class="fas fa-file-archive"></i> Download All';
      }, 3000);
      alert(`Download failed: ${error.message}`);
    } finally {
      setTimeout(() => {
        loadingOverlay.style.display = 'none';
        document.querySelector('.loading-text').textContent = 'Swinging into action...';
        progressText.textContent = '0%';
      }, 500);
    }
  });

  // Filter functionality
  function setActiveFilter(activeBtn) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    activeBtn.classList.add('active');
  }

  showAllBtn.addEventListener('click', () => {
    document.querySelectorAll('.image-box').forEach(box => {
      box.style.display = 'block';
      box.style.animation = 'fadeIn 0.5s ease-out';
    });
    setActiveFilter(showAllBtn);
  });

  showJpgBtn.addEventListener('click', () => {
    document.querySelectorAll('.image-box').forEach(box => {
      const imgSrc = box.querySelector('img').src.toLowerCase();
      if (imgSrc.endsWith('.jpg') || imgSrc.endsWith('.jpeg')) {
        box.style.display = 'block';
        box.style.animation = 'fadeIn 0.5s ease-out';
      } else {
        box.style.display = 'none';
      }
    });
    setActiveFilter(showJpgBtn);
  });

  showPngBtn.addEventListener('click', () => {
    document.querySelectorAll('.image-box').forEach(box => {
      const imgSrc = box.querySelector('img').src.toLowerCase();
      if (imgSrc.endsWith('.png')) {
        box.style.display = 'block';
        box.style.animation = 'fadeIn 0.5s ease-out';
      } else {
        box.style.display = 'none';
      }
    });
    setActiveFilter(showPngBtn);
  });

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    document.querySelectorAll('.image-box').forEach(box => {
      const imgAlt = box.querySelector('img').alt.toLowerCase();
      if (imgAlt.includes(searchTerm)) {
        box.style.display = 'block';
        box.style.animation = 'fadeIn 0.5s ease-out';
      } else {
        box.style.display = 'none';
      }
    });
  });

  setActiveFilter(showAllBtn);
});