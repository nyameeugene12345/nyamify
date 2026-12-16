import { useEffect, useState } from 'react';
import {
  Search, Plus, Heart, MessageCircle, Share2, Users,
  BriefcaseBusiness, Compass, Hash, Image, Send,
  MapPin, ArrowUpRight, Sparkles
} from 'lucide-react';
import './ConnectPage.css';

const POSTS_STORAGE_KEY = 'nyamify_connect_posts';

const initialPosts = [
  {
    id: 1,
    name: 'Ama Mensah',
    role: 'Entrepreneur',
    location: 'Accra, Ghana',
    category: 'Business',
    time: '2 hours ago',
    content: 'I am working on a new natural skincare brand. I believe local businesses can compete internationally when we focus on quality, consistency and strong branding. What has helped you grow your business?',
    likes: 18,
    comments: 6
  },
  {
    id: 2,
    name: 'Daniel Owusu',
    role: 'Digital Creator',
    location: 'Kumasi, Ghana',
    category: 'Technology',
    time: '5 hours ago',
    content: 'Today I explored how AI can help small businesses save time when creating content and responding to customers. Technology is becoming more accessible, and we should learn how to use it.',
    likes: 32,
    comments: 9
  },
  {
    id: 3,
    name: 'Sarah Boateng',
    role: 'Business Consultant',
    location: 'Tema, Ghana',
    category: 'Networking',
    time: 'Yesterday',
    content: 'A reminder to business owners: understanding your numbers matters. Track your sales, know your costs and make decisions based on real information.',
    likes: 24,
    comments: 4
  }
];

const people = [
  { name: 'Ama Mensah', role: 'Skincare Entrepreneur', location: 'Accra', type: 'Business' },
  { name: 'Daniel Owusu', role: 'Digital Creator', location: 'Kumasi', type: 'Personal' },
  { name: 'Sarah Boateng', role: 'Business Consultant', location: 'Tema', type: 'Business' },
  { name: 'Michael Asare', role: 'Web Developer', location: 'Cape Coast', type: 'Personal' }
];

const businesses = [
  { name: 'Ama Naturals', category: 'Beauty & Skincare', location: 'Accra, Ghana', description: 'Natural skincare products and body care.' },
  { name: 'Creative Pixel Studio', category: 'Design & Technology', location: 'Kumasi, Ghana', description: 'Brand identity, graphics and digital design.' },
  { name: 'Fresh Basket GH', category: 'Food & Agriculture', location: 'Tema, Ghana', description: 'Fresh produce and local food supplies.' }
];

const groups = [
  { name: 'Ghana Entrepreneurs', members: '120 members', description: 'A space for business owners to exchange ideas and experiences.' },
  { name: 'AI & Technology', members: '86 members', description: 'Explore AI, software, digital skills and practical technology.' },
  { name: 'Creative Minds', members: '64 members', description: 'Designers, creators, writers and innovative thinkers.' }
];

export default function ConnectPage() {
  const [activeTab, setActiveTab] = useState('Feed');
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = JSON.parse(
        window.localStorage.getItem(POSTS_STORAGE_KEY) || 'null'
      );

      return Array.isArray(savedPosts) ? savedPosts : initialPosts;
    } catch {
      return initialPosts;
    }
  });
  const [liked, setLiked] = useState(() => {
    try {
      const savedLikes = JSON.parse(
        window.localStorage.getItem('nyamify_connect_likes') || '[]'
      );
      return Array.isArray(savedLikes) ? savedLikes : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'nyamify_connect_likes',
        JSON.stringify(liked)
      );
    } catch (error) {
      console.error('Could not save likes:', error);
    }
  }, [liked]);
  const [search, setSearch] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [postText, setPostText] = useState('');
  const [category, setCategory] = useState('General');
  const [notice, setNotice] = useState('');
  const [activeCommentsPost, setActiveCommentsPost] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [commentsByPost, setCommentsByPost] = useState(() => {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem('nyamify_connect_comments') || '{}'
      );
      return saved && typeof saved === 'object' && !Array.isArray(saved)
        ? saved
        : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'nyamify_connect_comments',
        JSON.stringify(commentsByPost)
      );
    } catch (error) {
      console.error('Could not save comments:', error);
    }
  }, [commentsByPost]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        POSTS_STORAGE_KEY,
        JSON.stringify(posts)
      );
    } catch (error) {
      console.error('Could not save Connect posts:', error);
      setNotice('Unable to save posts on this device.');
    }
  }, [posts]);

  function publishPost(event) {
    event.preventDefault();
    if (!postText.trim()) return;

    const newPost = {
      id: Date.now(),
      name: 'You',
      role: 'Community Member',
      location: 'Ghana',
      category,
      time: 'Just now',
      content: postText.trim(),
      likes: 0,
      comments: 0
    };

    setPosts(current => [newPost, ...current]);
    setPostText('');
    setComposerOpen(false);
    setActiveTab('Feed');
    setNotice('Your post has been added to this local preview.');
  }

  function toggleLike(id) {
    setLiked(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  const filteredPosts = posts.filter(post =>
    `${post.name} ${post.content} ${post.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredPeople = people.filter(person =>
    `${person.name} ${person.role} ${person.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredBusinesses = businesses.filter(business =>
    `${business.name} ${business.category} ${business.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addComment(event, postId) {
    event.preventDefault();

    const text = commentText.trim();
    if (!text) return;

    const newComment = {
      id: Date.now(),
      name: 'You',
      text,
      time: new Date().toLocaleString()
    };

    setCommentsByPost(current => ({
      ...current,
      [postId]: [...(current[postId] || []), newComment]
    }));

    setCommentText('');
  }

  function deleteComment(postId, commentId) {
    setCommentsByPost(current => ({
      ...current,
      [postId]: (current[postId] || []).filter(
        comment => comment.id !== commentId
      )
    }));
  }
  return (
    <section className="connect-page">
      <div className="connect-heading">
        <div>
          <span className="connect-eyebrow">THE NYAMIFY NETWORK</span>
          <h1>NYAMIFY Connect</h1>
          <p>Meet people, exchange ideas and discover opportunities to grow.</p>
        </div>
        <button className="connect-create-button" onClick={() => setComposerOpen(true)}>
          <Plus size={18} /> Create Post
        </button>
      </div>

      <div className="connect-welcome">
        <div>
          <span><Sparkles size={15} /> COMMUNITY FOR EVERYONE</span>
          <h2>Good ideas grow when people connect.</h2>
          <p>Discover entrepreneurs, creators and professionals across Ghana.</p>
        </div>
        <Users size={65} />
      </div>

      <div className="connect-tabs">
        {[
          { name: 'Feed', icon: MessageCircle },
          { name: 'Discover', icon: Compass },
          { name: 'Businesses', icon: BriefcaseBusiness },
          { name: 'Groups', icon: Hash }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.name}
              className={activeTab === tab.name ? 'connect-tab active' : 'connect-tab'}
              onClick={() => {
                setActiveTab(tab.name);
                setSearch('');
                setNotice('');
              }}
            >
              <Icon size={17} /> {tab.name}
            </button>
          );
        })}
      </div>

      <div className="connect-search">
        <Search size={19} />
        <input
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder={
            activeTab === 'Feed' ? 'Search posts and discussions...' :
            activeTab === 'Discover' ? 'Search people and professionals...' :
            activeTab === 'Businesses' ? 'Search businesses and services...' :
            'Search community groups...'
          }
        />
      </div>

      {notice && <div className="connect-notice">{notice}</div>}

      {activeTab === 'Feed' && (
        <div className="connect-feed-layout">
          <div className="connect-post-column">
            <button className="connect-quick-post" onClick={() => setComposerOpen(true)}>
              <span className="connect-avatar">Y</span>
              <span>Share an idea, question or update...</span>
              <Plus size={19} />
            </button>

            {filteredPosts.length === 0 ? (
              <div className="connect-empty">No posts match your search.</div>
            ) : filteredPosts.map(post => (
              <article className="connect-post" key={post.id}>
                <div className="connect-post-header">
                  <div className="connect-avatar">{post.name.charAt(0)}</div>
                  <div className="connect-author">
                    <strong>{post.name}</strong>
                    <small>{post.role} Ã‚Â· {post.location}</small>
                  </div>
                  <span className="connect-post-time">{post.time}</span>
                </div>
                <span className="connect-category">{post.category}</span>
                <p className="connect-post-content">{post.content}</p>
                <div className="connect-post-actions">
                  <button
                    className={liked.includes(post.id) ? 'liked' : ''}
                    onClick={() => toggleLike(post.id)}
                  >
                    <Heart size={17} fill={liked.includes(post.id) ? 'currentColor' : 'none'} />
                    {post.likes + (liked.includes(post.id) ? 1 : 0)}
                  </button>
                  <button onClick={() => {
                    setActiveCommentsPost(activeCommentsPost === post.id ? null : post.id);
                    setCommentText('');
                  }}>
                    <MessageCircle size={17} /> {post.comments + (commentsByPost[post.id] || []).length}
                  </button>
                  <button onClick={() => setNotice('Post sharing will be enabled in a later version.')}>
                    <Share2 size={17} /> Share
                  </button>
                </div>
                {activeCommentsPost === post.id && (
                  <div className="connect-comments" style={{ marginTop: '16px', padding: '14px', borderRadius: '12px', background: 'rgba(128,128,128,0.08)' }}>
                    <div className="connect-comments-list">
                      {(commentsByPost[post.id] || []).length === 0 ? (
                        <p>No comments yet. Start the conversation.</p>
                      ) : (
                        (commentsByPost[post.id] || []).map(comment => (
                          <div key={comment.id} style={{ padding: '10px 0', borderBottom: '1px solid rgba(128,128,128,0.2)' }}>
                            <strong>{comment.name}</strong>
                            <small style={{ marginLeft: '10px', opacity: 0.65 }}>{comment.time}</small>
                            <p style={{ margin: '7px 0' }}>{comment.text}</p>
                            <button type="button" onClick={() => deleteComment(post.id, comment.id)}>
                              Delete
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    <form onSubmit={event => addComment(event, post.id)} style={{ display: 'flex', gap: '8px', marginTop: '12px', alignItems: 'flex-end' }}>
                      <textarea
                        value={commentText}
                        onChange={event => setCommentText(event.target.value)}
                        placeholder="Write a comment..."
                        maxLength={500}
                        rows={2}
                        required
                        style={{ flex: 1, minWidth: 0, padding: '10px', borderRadius: '8px', resize: 'vertical' }}
                      />
                      <button type="submit" disabled={!commentText.trim()}>
                        <Send size={15} /> Add Comment
                      </button>
                    </form>
                  </div>
                )}

              </article>
            ))}
          </div>

          <aside className="connect-side-column">
            <div className="connect-side-card">
              <h3>About Connect</h3>
              <p>A community where people can learn, share ideas and build meaningful professional relationships.</p>
              <div className="connect-side-stat"><Users size={17} /> Open to everyone</div>
              <div className="connect-side-stat"><MapPin size={17} /> Starting in Ghana</div>
            </div>
            <div className="connect-side-card">
              <h3>Community guidelines</h3>
              <p>Be respectful. Protect personal information. Avoid spam and misleading offers. Report inappropriate content.</p>
            </div>
          </aside>
        </div>
      )}

      {activeTab === 'Discover' && (
        <div className="connect-directory-grid">
          {filteredPeople.map(person => (
            <article className="connect-directory-card" key={person.name}>
              <div className="connect-profile-avatar">{person.name.charAt(0)}</div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
              <small><MapPin size={13} /> {person.location}, Ghana</small>
              <span className="connect-profile-type">{person.type} profile</span>
              <button onClick={() => setNotice('Profile connections will be enabled when accounts are connected.')}>
                View Profile <ArrowUpRight size={15} />
              </button>
            </article>
          ))}
          {filteredPeople.length === 0 && <div className="connect-empty">No people found.</div>}
        </div>
      )}

      {activeTab === 'Businesses' && (
        <div className="connect-directory-grid">
          {filteredBusinesses.map(business => (
            <article className="connect-directory-card business" key={business.name}>
              <div className="connect-profile-avatar"><BriefcaseBusiness size={25} /></div>
              <span className="connect-profile-type">{business.category}</span>
              <h3>{business.name}</h3>
              <p>{business.description}</p>
              <small><MapPin size={13} /> {business.location}</small>
              <button onClick={() => setNotice('Business profile details will be available when directory services are connected.')}>
                Explore Business <ArrowUpRight size={15} />
              </button>
            </article>
          ))}
          {filteredBusinesses.length === 0 && <div className="connect-empty">No businesses found.</div>}
        </div>
      )}

      {activeTab === 'Groups' && (
        <div className="connect-directory-grid">
          {groups.filter(group =>
            `${group.name} ${group.description}`.toLowerCase().includes(search.toLowerCase())
          ).map(group => (
            <article className="connect-directory-card" key={group.name}>
              <div className="connect-profile-avatar"><Users size={25} /></div>
              <h3>{group.name}</h3>
              <small>{group.members}</small>
              <p>{group.description}</p>
              <button onClick={() => setNotice('Group membership will be available after account services are connected.')}>
                Explore Group <ArrowUpRight size={15} />
              </button>
            </article>
          ))}
        </div>
      )}

      <div className="connect-preview-note">
        <Sparkles size={16} />
        This is a demonstration using sample profiles and posts. Real community accounts and shared content are not connected yet.
      </div>

      {composerOpen && (
        <div className="connect-modal-backdrop" onClick={() => setComposerOpen(false)}>
          <form className="connect-composer" onSubmit={publishPost} onClick={event => event.stopPropagation()}>
            <div className="connect-composer-heading">
              <div><span>NYAMIFY CONNECT</span><h2>Create a post</h2></div>
              <button type="button" onClick={() => setComposerOpen(false)}>Ã¢Å“â€¢</button>
            </div>
            <label>What would you like to share?</label>
            <textarea
              value={postText}
              onChange={event => setPostText(event.target.value)}
              placeholder="Share an idea, ask a question or tell the community what you're working on..."
              rows={6}
              maxLength={1000}
              required
            />
            <div className="connect-composer-bottom">
              <select value={category} onChange={event => setCategory(event.target.value)}>
                <option>General</option>
                <option>Business</option>
                <option>Technology</option>
                <option>Networking</option>
                <option>Creative</option>
              </select>
              <span>{postText.length}/1000</span>
            </div>
            <button className="connect-publish-button" type="submit" disabled={!postText.trim()}>
              <Send size={16} /> Publish Post
            </button>
            <small className="connect-local-warning">Local preview only. This post will not be shared with other users.</small>
          </form>
        </div>
      )}
    </section>
  );
}

