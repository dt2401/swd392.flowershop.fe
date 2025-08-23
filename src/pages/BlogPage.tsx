import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './BlogPage.css';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export const BlogPage: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // In a real app, you would fetch from an API
    const mockPosts: BlogPost[] = [
      {
        id: '1',
        title: "Mother's Day Statistics 2023 Survey",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "June 1, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=636&q=80",
        category: "Seasonal"
      },
      {
        id: '2',
        title: "A Guide to May Birth Flowers",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "June 1, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80",
        category: "Guides"
      },
      {
        id: '3',
        title: "Father's Day: The perfect gift to say thank you",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "June 1, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=636&q=80",
        category: "Seasonal"
      },
      {
        id: '4',
        title: "How to Keep Your Flowers Fresh Longer",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "May 25, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80",
        category: "Tips & Tricks"
      },
      {
        id: '5',
        title: "The Language of Flowers: What Each Bloom Means",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "May 18, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=636&q=80",
        category: "Education"
      },
      {
        id: '6',
        title: "Sustainable Floristry: Eco-Friendly Practices",
        excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt...",
        date: "May 12, 2023",
        author: "Apollo Theme",
        image: "https://images.unsplash.com/photo-1557428894-56bcc97113fe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=736&q=80",
        category: "Sustainability"
      }
    ];
    
    // Simulate loading delay
    setTimeout(() => {
      setBlogPosts(mockPosts);
      setIsLoading(false);
    }, 800);
  }, []);

  return (
    <div className="blog-page">
      <div className="blog-page__header">
        <div className="blog-page__title-container">
          <h1 className="blog-page__title">News</h1>
        </div>
      </div>
      
      <div className="blog-page__content">
        {isLoading ? (
          <div className="blog-page__loading">
            <div className="blog-page__loading-spinner"></div>
            <p>Loading blog posts...</p>
          </div>
        ) : (
          <div className="blog-page__posts-grid">
            {blogPosts.map((post, index) => (
              <motion.div 
                className="blog-post-card"
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="blog-post-card__image-container">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="blog-post-card__image" 
                  />
                  <div className="blog-post-card__category">{post.category}</div>
                </div>
                
                <div className="blog-post-card__content">
                  <h2 className="blog-post-card__title">{post.title}</h2>
                  
                  <div className="blog-post-card__meta">
                    <span className="blog-post-card__date">{post.date}</span>
                    <span className="blog-post-card__separator">•</span>
                    <span className="blog-post-card__author">{post.author}</span>
                  </div>
                  
                  <p className="blog-post-card__excerpt">{post.excerpt}</p>
                  
                  <a href={`/blog/${post.id}`} className="blog-post-card__read-more">
                    Read more
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};