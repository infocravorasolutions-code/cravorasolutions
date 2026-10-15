import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    slug: 'how-to-build-mvp-in-12-weeks',
    title: 'How to Build a Scalable MVP in 12 Weeks',
    excerpt: 'The framework Cravora uses to scope, build, and ship a first version in 8–12 weeks.',
    image: '/brand/hero-dashboard.jpg',
    readTime: '6 min read',
  },
  {
    slug: 'custom-software-vs-saas',
    title: 'Custom Software vs. Off-the-Shelf SaaS',
    excerpt: 'When a custom build pays off, and when an existing tool is the better call.',
    image: '/brand/office-work.jpg',
    readTime: '5 min read',
  },
];

export const HomeInsights: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">From the Journal</h2>
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-700">
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <img src={post.image} alt="" loading="lazy" className="h-48 w-full object-cover object-top" />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">{post.readTime}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-navy">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
