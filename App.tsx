import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ArticleCard } from './components/ArticleCard';
import { BookCard } from './components/BookCard';
import { Editor } from './components/Editor';
import { Article, Book, ViewMode, Video } from './types';
import { PlayCircle, Youtube, Search } from 'lucide-react';

// Mock Data
const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Morning Rituals for a Calm Mind',
    excerpt: 'How starting the day with silence and a cup of rose tea can transform your productivity and inner peace.',
    content: 'The sun had barely risen when I set the kettle to boil. There is something profoundly grounding about the ritual of tea...',
    date: '2023-10-15T08:00:00Z',
    imageUrl: 'https://picsum.photos/id/106/800/600',
    tags: ['Wellness', 'Morning', 'Wisdom']
  },
  {
    id: '2',
    title: 'Designing a Workspace that Inspires',
    excerpt: 'Minimalism meets warmth. Exploring textures and tones for the perfect creative sanctuary.',
    content: 'My desk is more than furniture; it is a canvas. I chose a matte finish stone surface combined with...',
    date: '2023-10-12T14:30:00Z',
    imageUrl: 'https://picsum.photos/id/366/800/600',
    tags: ['Decor', 'Productivity']
  },
  {
    id: '3',
    title: 'The Art of Journaling',
    excerpt: 'Why putting pen to paper is the ultimate act of self-care in a digital world.',
    content: 'In a world of pixels, ink feels permanent and deliberate. Yesterday, I bought a new notebook bound in...',
    date: '2023-10-10T09:15:00Z',
    imageUrl: 'https://picsum.photos/id/24/800/600',
    tags: ['Journaling', 'Mindfulness', 'Wisdom']
  },
  {
    id: '4',
    title: 'A Letter to My Younger Self',
    excerpt: 'Reflecting on the lessons learned through heartbreak and success. Patience is the greatest virtue.',
    content: 'If I could sit across from the girl I was ten years ago, I would tell her to breathe. I would tell her that...',
    date: '2023-10-05T18:20:00Z',
    imageUrl: 'https://picsum.photos/id/65/800/600',
    tags: ['Personal', 'Wisdom']
  },
  {
    id: '5',
    title: 'Rose & Cardamom Tea Cake',
    excerpt: 'A delicate, floral tea cake perfect for afternoon gatherings. Gluten-free and refined sugar-free.',
    content: 'There is nothing quite like the scent of cardamom wafting through the house on a Sunday afternoon. This cake pairs perfectly with Earl Grey.\n\nIngredients:\n- 1 cup almond flour\n- 2 eggs\n- 1 tsp rose water\n- 1/2 tsp cardamom\n\nInstructions:\nMix wet and dry ingredients separately...',
    date: '2023-10-01T10:00:00Z',
    imageUrl: 'https://picsum.photos/id/431/800/600',
    tags: ['Recipe', 'Food']
  }
];

const MY_BOOKS: Book[] = [
  {
    id: 'b1',
    title: 'The Quiet Corner',
    description: 'A guided journal for introspection and finding peace in chaos. Includes 365 daily prompts.',
    coverUrl: 'https://picsum.photos/id/24/300/450',
    link: '#'
  },
  {
    id: 'b2',
    title: 'Pastel Dreams',
    description: 'A collection of poetry and photography celebrating the soft aesthetics of everyday life.',
    coverUrl: 'https://picsum.photos/id/360/300/450',
    link: '#'
  }
];

const YOUTUBE_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'October Vlog: Cozy Days & Book Writing',
    youtubeId: 'dQw4w9WgXcQ' // Rick Roll placeholder, implies video ID
  },
  {
    id: 'v2',
    title: 'My Desk Setup Tour 2024',
    youtubeId: '5qap5aO4i9A' // Lofi Girl placeholder
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.HOME);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Load from local storage on mount (simulated persistence)
  useEffect(() => {
    const saved = localStorage.getItem('chic_ink_articles');
    if (saved) {
      setArticles(JSON.parse(saved));
    }
  }, []);

  const saveArticle = (article: Article) => {
    const newArticles = [article, ...articles];
    setArticles(newArticles);
    localStorage.setItem('chic_ink_articles', JSON.stringify(newArticles));
    setView(ViewMode.HOME);
  };

  const openArticle = (article: Article) => {
    setSelectedArticle(article);
    setView(ViewMode.ARTICLE);
  };

  // Render Functions
  const renderSidebar = () => (
    <aside className="space-y-12">
      {/* About Me */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 text-center">
         <div className="w-24 h-24 mx-auto bg-stone-200 rounded-full mb-4 overflow-hidden">
            <img src="https://picsum.photos/id/64/200/200" alt="Author" className="w-full h-full object-cover" />
         </div>
         <h4 className="font-serif text-xl mb-2 text-stone-800">Hello, I'm Sophia.</h4>
         <p className="text-stone-500 font-light text-sm leading-relaxed mb-6">
           Author, dreamer, and tea enthusiast. Sharing my journey in self-publishing and mindful living.
         </p>
         <button onClick={() => setView(ViewMode.BOOKS)} className="text-dusty-pink-500 text-sm font-bold uppercase tracking-widest hover:text-dusty-pink-600">
           View My Books
         </button>
      </div>

      {/* YouTube Widget */}
      <div className="bg-stone-800 p-8 rounded-xl text-white shadow-lg shadow-stone-300">
        <div className="flex items-center space-x-2 mb-6">
           <Youtube className="text-red-500" />
           <h4 className="font-serif text-xl">Latest on YouTube</h4>
        </div>
        <div className="space-y-6">
          {YOUTUBE_VIDEOS.map(video => (
            <div key={video.id} className="group cursor-pointer">
              <div className="aspect-video bg-stone-700 rounded-lg mb-2 overflow-hidden relative">
                <img 
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`} 
                  alt={video.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <PlayCircle size={40} className="text-white/80 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <h5 className="font-medium text-sm leading-tight group-hover:text-dusty-pink-300 transition-colors">{video.title}</h5>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );

  const renderHome = () => (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-stone-900/20 z-10"></div>
        <img src="https://picsum.photos/id/42/1920/1080" alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 text-center text-white px-4 max-w-3xl mx-auto">
          <span className="block text-sm font-bold tracking-[0.3em] mb-4 uppercase text-dusty-pink-200">Lifestyle & Literature</span>
          <h2 className="font-serif text-5xl md:text-6xl mb-6 leading-tight">Curating a Life of <br/> <span className="italic text-dusty-pink-300">Quiet Elegance</span></h2>
          <button 
            onClick={() => setView(ViewMode.BOOKS)}
            className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/50 text-white rounded-full hover:bg-white hover:text-stone-900 transition-all duration-300"
          >
            Explore My Books
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-12">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-8">
            <h3 className="font-serif text-2xl text-stone-800">Latest Stories</h3>
            <span className="text-stone-400 text-sm italic">{articles.length} posts</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.slice(0, 4).map(article => (
              <ArticleCard key={article.id} article={article} onClick={openArticle} />
            ))}
          </div>
          
          <div className="text-center pt-8">
             <button onClick={() => setView(ViewMode.BLOG)} className="text-stone-500 font-serif italic hover:text-dusty-pink-500 transition-colors">
               View All Posts →
             </button>
          </div>
        </div>

        {/* Sidebar */}
        {renderSidebar()}
      </div>
    </div>
  );

  const renderFeed = (filterFn?: (a: Article) => boolean, title: string = "The Journal", subtitle: string = "Musings on life, style, and creativity.") => {
    const displayArticles = filterFn ? articles.filter(filterFn) : articles;
    
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 space-y-4">
           <h2 className="font-serif text-4xl text-stone-800">{title}</h2>
           <div className="w-16 h-1 bg-dusty-pink-200 mx-auto"></div>
           <p className="text-stone-500 font-light italic">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
             {displayArticles.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {displayArticles.map(article => (
                    <ArticleCard key={article.id} article={article} onClick={openArticle} />
                  ))}
               </div>
             ) : (
               <div className="text-center py-20 text-stone-400">
                 <p>No articles found in this collection yet.</p>
               </div>
             )}
          </div>
          {renderSidebar()}
        </div>
      </div>
    );
  };

  const renderArticle = () => {
    if (!selectedArticle) return null;
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button 
          onClick={() => setView(ViewMode.HOME)}
          className="mb-8 text-stone-500 hover:text-stone-800 flex items-center space-x-2 transition-colors"
        >
          <span>← Back to Home</span>
        </button>
        
        <header className="mb-10 text-center">
          <span className="inline-block px-3 py-1 bg-dusty-pink-50 text-dusty-pink-600 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
             {selectedArticle.tags[0]}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-stone-800 mb-6 leading-tight">
            {selectedArticle.title}
          </h1>
          <div className="text-stone-400 text-sm">
             {new Date(selectedArticle.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {selectedArticle.imageUrl && (
          <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-12 shadow-lg">
            <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="prose prose-stone prose-lg max-w-none font-light">
          <div className="whitespace-pre-wrap leading-loose text-stone-600 first-letter:text-5xl first-letter:font-serif first-letter:text-stone-800 first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
            {selectedArticle.content}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-stone-200">
           <h3 className="font-serif text-2xl mb-6">You might also like...</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.filter(a => a.id !== selectedArticle.id).slice(0, 2).map(article => (
                <div key={article.id} onClick={() => openArticle(article)} className="cursor-pointer group">
                  <div className="h-40 rounded-lg overflow-hidden mb-3">
                    <img src={article.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  </div>
                  <h4 className="font-serif text-lg group-hover:text-dusty-pink-500 transition-colors">{article.title}</h4>
                </div>
              ))}
           </div>
        </div>
      </div>
    );
  };

  const renderBooks = () => (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl text-stone-800 mb-4">My KDP Collection</h2>
        <p className="text-stone-500 font-light max-w-2xl mx-auto">
          Books written with heart, designed with soul. Available exclusively on Amazon KDP.
        </p>
      </div>

      <div className="space-y-4">
        {MY_BOOKS.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <div className="bg-stone-50 rounded-xl p-12 mt-20 text-center">
        <h3 className="font-serif text-2xl text-stone-800 mb-4">Want to learn how I publish?</h3>
        <p className="text-stone-500 mb-6">Check out my YouTube channel for weekly tutorials on KDP and creative writing.</p>
        <button className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-lg shadow-red-200">
          <Youtube className="mr-2" />
          Visit Channel
        </button>
      </div>
    </div>
  );

  return (
    <Layout currentView={view} setView={setView}>
      {view === ViewMode.HOME && renderHome()}
      {view === ViewMode.BLOG && renderFeed(undefined, "The Journal", "Stories, updates, and daily musings.")}
      {view === ViewMode.WISDOM && renderFeed(
          (a) => a.tags.some(tag => ['Wisdom', 'Mindfulness', 'Wellness', 'Growth'].includes(tag)), 
          "Wisdom & Insight", 
          "A collection of thoughts for a clearer mind and a lighter heart."
      )}
      {view === ViewMode.RECIPE && renderFeed(
          (a) => a.tags.some(tag => ['Recipe', 'Food', 'Cooking', 'Baking'].includes(tag)), 
          "The Kitchen", 
          "Nourishing recipes for the body and soul."
      )}
      {view === ViewMode.ARTICLE && renderArticle()}
      {view === ViewMode.EDITOR && <Editor onSave={saveArticle} onCancel={() => setView(ViewMode.HOME)} />}
      {view === ViewMode.BOOKS && renderBooks()}
    </Layout>
  );
};

export default App;