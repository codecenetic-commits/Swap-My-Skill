// Sample blog data
const blogPosts = [
  {
    id: 1,
    title: "What is SEO? A Beginner's Guide",
    excerpt: "Learn the fundamentals of Search Engine Optimization and how to improve your website's visibility.",
    date: "November 15, 2025",
    category: "marketing",
    readTime: "5 min read",
    author: "Alex Johnson",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Advanced JavaScript Tips for Experienced Developers",
    excerpt: "Take your JavaScript skills to the next level with these advanced techniques and best practices.",
    date: "November 10, 2025",
    category: "technology",
    readTime: "8 min read",
    author: "Sam Rivera",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Web Design Trends to Watch in 2025",
    excerpt: "Explore the latest web design trends that are shaping the digital landscape this year.",
    date: "November 5, 2025",
    category: "design",
    readTime: "6 min read",
    author: "Taylor Smith",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Building Accessible Websites: A Comprehensive Guide",
    excerpt: "Learn how to create websites that are accessible to all users, regardless of abilities.",
    date: "October 28, 2025",
    category: "design",
    readTime: "10 min read",
    author: "Jordan Lee",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Understanding CSS Grid vs Flexbox",
    excerpt: "When to use CSS Grid and when to use Flexbox for your layout needs.",
    date: "October 20, 2025",
    category: "technology",
    readTime: "7 min read",
    author: "Casey Brown",
    image: "https://images.unsplash.com/photo-1517677129309-49de8a142ee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Content Marketing Strategies That Actually Work",
    excerpt: "Discover proven content marketing strategies that drive engagement and conversions.",
    date: "October 12, 2025",
    category: "marketing",
    readTime: "9 min read",
    author: "Morgan Taylor",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    title: "AI & Automation",
    excerpt: "Explore cutting-edge AI and automation tools including chatbots, AI resume analyzers, image generators, Python automation scripts, and WhatsApp automation tools.",
    date: "November 26, 2025",
    category: "technology",
    readTime: "8 min read",
    author: "Tech Team",
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    title: "Business / Startup Side",
    excerpt: "Essential business and startup strategies including landing page optimization, brand kit creation, competitor analysis, social media content calendars, and SEO keyword research with downloadable packs.",
    date: "November 26, 2025",
    category: "marketing",
    readTime: "9 min read",
    author: "Business Team",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

// DOM Elements
const blogGrid = document.getElementById('blogGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const currentPageSpan = document.querySelector('.current-page');

// State variables
let currentPage = 1;
const postsPerPage = 3;
let filteredPosts = [...blogPosts];
let activeFilter = 'all';

// Initialize the blog
document.addEventListener('DOMContentLoaded', () => {
  renderBlogPosts();
  setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener('input', handleSearch);
  
  // Filter functionality
  filterButtons.forEach(button => {
    button.addEventListener('click', handleFilter);
  });
  
  // Pagination functionality
  prevPageBtn.addEventListener('click', goToPrevPage);
  nextPageBtn.addEventListener('click', goToNextPage);
  
  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  
  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }
}

// Handle search input
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase();
  
  if (searchTerm === '') {
    filteredPosts = activeFilter === 'all' ? [...blogPosts] : blogPosts.filter(post => post.category === activeFilter);
  } else {
    filteredPosts = blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm) || 
                           post.excerpt.toLowerCase().includes(searchTerm);
      const matchesFilter = activeFilter === 'all' || post.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }
  
  currentPage = 1;
  renderBlogPosts();
}

// Handle category filtering
function handleFilter(e) {
  // Update active button
  filterButtons.forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  
  // Update filter
  activeFilter = e.target.dataset.category;
  
  // Filter posts
  if (activeFilter === 'all') {
    filteredPosts = [...blogPosts];
  } else {
    filteredPosts = blogPosts.filter(post => post.category === activeFilter);
  }
  
  // Apply search filter if there's a search term
  const searchTerm = searchInput.value.toLowerCase();
  if (searchTerm) {
    filteredPosts = filteredPosts.filter(post => 
      post.title.toLowerCase().includes(searchTerm) || 
      post.excerpt.toLowerCase().includes(searchTerm)
    );
  }
  
  currentPage = 1;
  renderBlogPosts();
}

// Pagination functions
function goToPrevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderBlogPosts();
  }
}

function goToNextPage() {
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderBlogPosts();
  }
}

// Render blog posts
function renderBlogPosts() {
  // Calculate pagination
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const postsToShow = filteredPosts.slice(startIndex, endIndex);
  
  // Update pagination controls
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
  currentPageSpan.textContent = currentPage;
  
  // Render posts
  if (postsToShow.length === 0) {
    blogGrid.innerHTML = '<p class="no-results">No blog posts found matching your criteria.</p>';
    return;
  }
  
  blogGrid.innerHTML = postsToShow.map(post => {
    // Generate slug from title
    const slug = post.title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    
    // Map to actual filenames
    let filename = '';
    if (slug.includes('seo')) {
      filename = 'what-is-seo.html';
    } else if (slug.includes('javascript')) {
      filename = 'advanced-javascript-tips.html';
    } else if (slug.includes('web-design')) {
      filename = 'web-design-trends.html';
    } else if (slug.includes('ai') || slug.includes('automation')) {
      filename = 'ai-automation.html';
    } else if (slug.includes('business') || slug.includes('startup')) {
      filename = 'business-startup-side.html';
    } else {
      // Default fallback
      filename = 'what-is-seo.html';
    }
    
    return `
    <article class="blog-card">
      <img src="${post.image}" alt="${post.title}" class="card-image" loading="lazy">
      <div class="card-content">
        <span class="card-tag">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
        <h2 class="card-title">${post.title}</h2>
        <p class="card-excerpt">${post.excerpt}</p>
        <div class="card-meta">
          <span>${post.author}</span>
          <span>${post.date}</span>
          <span>${post.readTime}</span>
        </div>
        <a href="/blog/post/${filename}" class="read-more">Read more</a>
      </div>
    </article>
  `;}).join('');
}

// Helper function to create URL-friendly slugs
function getPostSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Table of Contents functionality
  const tocLinks = document.querySelectorAll('.toc a');
  tocLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
        
        // Update URL without page reload
        history.pushState(null, null, `#${targetId}`);
      }
    });
  });
});