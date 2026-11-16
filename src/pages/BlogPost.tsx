import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { blogPosts, type BlogPost as Post } from '@/data/blog';
import { fetchPublishedPost } from '@/lib/blogDb';
import PageLoader from '@/components/PageLoader';
import blogFaqs from '@/data/blogFaqs.json';
import { site } from '@/data/site';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  // Built-in guides are available instantly; dashboard posts load from the database.
  const builtIn = blogPosts.find((p) => p.slug === slug && p.published) ?? null;
  const [post, setPost] = useState<Post | null | undefined>(builtIn ?? undefined);

  useEffect(() => {
    if (!slug) return;
    let alive = true;
    fetchPublishedPost(slug).then((p) => alive && setPost(p));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (post === undefined) return <PageLoader />;
  if (!post) {
    return <Navigate to="/404" replace />;
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${site.url}/blog/${post.slug}`,
    },
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: {
        '@type': 'ImageObject',
        url: `${site.url}/logo.svg`,
      },
    },
    datePublished: post.date,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: site.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${site.url}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${site.url}/blog/${post.slug}`,
      },
    ],
  };

  const faqs = (blogFaqs as Record<string, Array<{ question: string; answer: string }>>)[post.slug] ?? [];
  const faqSchema = faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        image={post.image}
        jsonLd={faqSchema ? [articleSchema, breadcrumbJsonLd, faqSchema] : [articleSchema, breadcrumbJsonLd]}
      />
      <PageHero
        title={post.title}
        image={post.image}
        breadcrumb="Article"
      >
        <p className="mt-4 text-cream/80">
          Published on {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </PageHero>

      <section className="container-page py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-forest mx-auto lg:prose-lg"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        {faqs.length > 0 && (
          <div className="mx-auto mt-14 max-w-3xl">
            <h2 className="text-2xl font-extrabold text-forest-800 sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-forest-100 rounded-3xl border border-forest-100 bg-white">
              {faqs.map((f) => (
                <div key={f.question} className="p-6">
                  <h3 className="text-base font-extrabold text-forest-800 sm:text-lg">{f.question}</h3>
                  <p className="mt-2 leading-relaxed text-ink/85">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-forest-50 p-6 text-center">
          <p className="font-bold text-forest-800">Looking for a Maine Coon kitten in Indiana or Kentucky?</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-sm">
            <Link to="/cats" className="btn-primary px-4 py-2 text-sm">Kittens for sale now</Link>
            <Link to="/maine-coon-kittens/indiana" className="btn-ghost px-4 py-2 text-sm">Indiana</Link>
            <Link to="/maine-coon-kittens/kentucky" className="btn-ghost px-4 py-2 text-sm">Kentucky</Link>
          </div>
        </div>
        <div className="mt-16 text-center">
          <Link to="/blog" className="btn-ghost">
            &larr; Back to all posts
          </Link>
        </div>
      </section>
    </>
  );
}
