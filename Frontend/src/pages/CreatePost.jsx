import React from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom"

const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    axios.post("http://localhost:3000/create-post", formData)
      .then(() => navigate("/feed"))
      .catch((err) => {
        console.log(err)
        alert("Error creating post")
      })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cp-root {
          min-height: 100vh;
          background: #f7f4ef;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          padding: 2rem;
        }

        .cp-card {
          background: #fff;
          width: 100%;
          max-width: 480px;
          border-radius: 4px;
          padding: 3rem 3rem 2.5rem;
          box-shadow: 0 2px 40px rgba(0,0,0,0.07);
        }

        .cp-label-top {
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #b8a99a;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .cp-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.4rem;
          font-weight: 600;
          color: #1a1612;
          line-height: 1.1;
          margin-bottom: 2.5rem;
        }

        .cp-divider {
          width: 40px;
          height: 2px;
          background: #c9a87c;
          margin-bottom: 2.5rem;
        }

        .cp-field {
          margin-bottom: 1.5rem;
        }

        .cp-field label {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #9c8c7c;
          font-weight: 500;
          margin-bottom: 0.6rem;
        }

        .cp-file-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 1.5px dashed #ddd5c8;
          border-radius: 4px;
          padding: 1rem 1.25rem;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          color: #9c8c7c;
          font-size: 0.875rem;
        }

        .cp-file-label:hover {
          border-color: #c9a87c;
          background: #fdf9f5;
          color: #6b5c4c;
        }

        .cp-file-label svg {
          flex-shrink: 0;
          opacity: 0.6;
        }

        .cp-file-input {
          display: none;
        }

        .cp-text-input {
          width: 100%;
          border: 1.5px solid #e8e0d6;
          border-radius: 4px;
          padding: 0.85rem 1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          color: #1a1612;
          background: #fff;
          outline: none;
          transition: border-color 0.2s;
        }

        .cp-text-input::placeholder { color: #c4b8ab; }

        .cp-text-input:focus {
          border-color: #c9a87c;
        }

        .cp-submit {
          width: 100%;
          margin-top: 0.5rem;
          padding: 1rem;
          background: #1a1612;
          color: #f7f4ef;
          border: none;
          border-radius: 4px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
        }

        .cp-submit:hover {
          background: #c9a87c;
          transform: translateY(-1px);
        }

        .cp-submit:active { transform: translateY(0); }

        .cp-footer {
          text-align: center;
          margin-top: 1.5rem;
        }

        .cp-footer a {
          font-size: 0.8rem;
          color: #b8a99a;
          text-decoration: none;
          letter-spacing: 0.05em;
          transition: color 0.2s;
        }

        .cp-footer a:hover { color: #c9a87c; }
      `}</style>

      <div className="cp-root">
        <div className="cp-card">
          <p className="cp-label-top">Share a Snap</p>
          <h1 className="cp-title">Create<br />Post</h1>
          <div className="cp-divider" />

          <form onSubmit={handleSubmit}>
            <div className="cp-field">
              <label>Photo</label>
              <label className="cp-file-label" htmlFor="image-upload">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <span>Choose an image…</span>
              </label>
              <input
                id="image-upload"
                className="cp-file-input"
                type="file"
                name="image"
                accept="image/*"
                onChange={e => {
                  const label = e.target.previousSibling || document.querySelector('.cp-file-label span');
                  const span = e.target.closest('.cp-field').querySelector('label.cp-file-label span');
                  if (span && e.target.files[0]) span.textContent = e.target.files[0].name;
                }}
              />
            </div>

            <div className="cp-field">
              <label>Caption</label>
              <input
                className="cp-text-input"
                type="text"
                name="caption"
                placeholder="Write something…"
                required
              />
            </div>

            <button className="cp-submit" type="submit">Publish Post</button>
          </form>

          <div className="cp-footer">
            <a href="/feed">← Back to feed</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default CreatePost