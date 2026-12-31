export const dynamic = 'force-dynamic';

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import axios from 'axios';

async function getLocalPosts() {
  const dir = path.join(process.cwd(), 'news/content');
  if (!fs.existsSync(dir)) return [];
  
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.mdx'));
  return files.map(filename => {
    const fileContent = fs.readFileSync(path.join(dir, filename), 'utf-8');
    const { data } = matter(fileContent);
    return {
      slug: filename.replace('.mdx', ''),
      title: data.title || 'Untitled Local Post',
      date: data.date ? new Date(data.date) : new Date(),
      summary: data.summary || '',
      source: 'Local'
    };
  });
}

async function getGithubPosts() {
  const githubToken = process.env.GITHUB_ACCESS_TOKEN || process.env.GH_API_ACCESS_KEY;
  if (!githubToken) return [];
  
  const query = `
    query {
      repository(owner: "Tin-Systems-Platform", name: "Tinos3") {
        discussions(first: 10, orderBy: {field: CREATED_AT, direction: DESC}) {
          nodes {
            id
            title
            createdAt
            bodyText
            category {
              name
              slug
            }
          }
        }
      }
    }
  `;

  try {
    const response = await axios.post('https://api.github.com/graphql', { query }, {
      headers: {
        Authorization: `Bearer ${githubToken}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Tinos3-App'
      }
    });
    
   return (response.data.data?.repository?.discussions?.nodes || [])
  .filter(node => node.category?.slug === 'announcements')
  .map(node => ({
    slug: node.id,
    title: node.title,
    date: new Date(node.createdAt),
    summary: node.bodyText,
    source: 'GitHub'
  }));
  } catch (e) {
    console.error("GitHub search failed, using only local posts", e.message);
    return [];
  }
}

export default async function NewsIndex() {
  // Haetaan rinnakkain molemmista lähteistä
  const [localPosts, githubPosts] = await Promise.all([getLocalPosts(), getGithubPosts()]);
  
  // Yhdistetään ja järjestetään päivämäärän mukaan (uusin ensin)
  const allPosts = [...localPosts, ...githubPosts].sort((a, b) => b.date - a.date);

  return (
    <div className="max-w-5xl">
      <header className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Updates</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Tinos3 devlogs & news</h1>
        <p className="mt-4 leading-7 text-zinc-400">Project announcements and development updates.</p>
      </header>
      <div className="space-y-3">
        {allPosts.map((post) => (
          <Link key={post.slug} href={`/news/${post.slug}`} className="block group">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition duration-300 group-hover:border-zinc-600 group-hover:bg-zinc-900 sm:p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-zinc-500">{post.date.toLocaleDateString('fi-FI')}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">{post.source}</span>
              </div>
              <h2 className="mt-1 mb-2 text-xl font-bold text-white group-hover:text-cyan-200">
                {post.title}
              </h2>
              <p className="text-sm text-zinc-400 line-clamp-2">{post.summary}</p>
            </div>
          </Link>
        ))}
        {allPosts.length === 0 && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <p className="font-semibold text-zinc-200">No news posts are available right now.</p>
            <p className="mt-2 text-sm text-zinc-400">
              Browse project announcements on{' '}
              <a
                href="https://github.com/Tin-Systems-Platform/Tinos3/discussions/categories/announcements"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                GitHub
              </a>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
