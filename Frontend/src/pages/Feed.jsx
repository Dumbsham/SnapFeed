import React, { useEffect, useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const Feed = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image: "https://images.unsplash.com/photo-1770932536808-bd67e5809870?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0",
      caption: "Beautiful"
    }
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then((res) => setPosts(res.data.posts))
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .fd-root {
          min-height: 100vh;
          background: #f7f4ef;
          font-family: 'DM Sans', sans-serif;
        }

        .fd-header {
          background: #fff;
          border-bottom: 1px solid #ede8e1;
          padding: 1.25rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .fd-brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #1a1612;
          letter-spacing: -0.01em;
        }

        .fd-brand span {
          color: #c9a87c;
          font-style: italic;
        }

        .fd-new-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #1a1612;
          color: #f7f4ef;
          border: none;
          border-radius: 4px;
          padding: 0.6rem 1.1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        }

        .fd-new-btn:hover { background: #c9a87c; }

        .fd-body {
          max-width: 640px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem;
        }

        .fd-meta {
          margin-bottom: 2rem;
        }

        .fd-meta-label {
          font-size: 0.7rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #b8a99a;
          font-weight: 500;
        }

        .fd-empty {
          text-align: center;
          padding: 5rem 2rem;
          color: #b8a99a;
        }

        .fd-empty-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          opacity: 0.4;
        }

        .fd-empty h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          color: #1a1612;
          margin-bottom: 0.5rem;
        }

        .fd-empty p {
          font-size: 0.9rem;
        }

        .fd-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .fd-card {
          background: #fff;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 1px 20px rgba(0,0,0,0.05);
          transition: transform 0.25s, box-shadow 0.25s;
        }

        .fd-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .fd-img-wrap {
          width: 100%;
          aspect-ratio: 4/3;
          overflow: hidden;
          background: #ede8e1;
        }

        .fd-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s;
        }

        .fd-card:hover .fd-img-wrap img {
          transform: scale(1.03);
        }

        .fd-card-body {
          padding: 1.25rem 1.5rem 1.5rem;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }

        .fd-caption {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          color: #1a1612;
          line-height: 1.4;
          font-style: italic;
        }

        .fd-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c9a87c;
          flex-shrink: 0;
          margin-top: 0.55rem;
        }
      `}</style>

      <div className="fd-root">
        <header className="fd-header">
          <div className="fd-brand">Snap<span>feed</span></div>
          <button className="fd-new-btn" onClick={() => navigate('/create-post')}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Post
          </button>
        </header>

        <main className="fd-body">
          <div className="fd-meta">
            <span className="fd-meta-label">{posts.length} {posts.length === 1 ? 'moment' : 'moments'} captured</span>
          </div>

          {posts.length === 0 ? (
            <div className="fd-empty">
              <div className="fd-empty-icon">✦</div>
              <h2>Nothing here yet</h2>
              <p>Be the first to share a moment.</p>
            </div>
          ) : (
            <div className="fd-list">
              {posts.map((post) => (
                <div key={post._id} className="fd-card">
                  {post.image && (
                    <div className="fd-img-wrap">
                      <img src={post.image} alt={post.caption} />
                    </div>
                  )}
                  <div className="fd-card-body">
                    <p className="fd-caption">"{post.caption}"</p>
                    <div className="fd-dot" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  )
}

export default Feed