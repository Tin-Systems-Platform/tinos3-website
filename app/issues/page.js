export const dynamic = 'force-dynamic';

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import axios from 'axios';
import { getProposalForIssue } from '@/lib/proposals';

async function getGithubPosts() {
  if (!process.env.GITHUB_ACCESS_TOKEN) return [];
  
 const query = `
  query {
    repository(owner: "Tin-Systems-Platform", name: "Tinos3") {
      issues(
        first: 20
        states: OPEN
        orderBy: {field: CREATED_AT, direction: DESC}
      ) {
        nodes {
          id
          number
          title
          bodyText
          createdAt
          updatedAt
          state
          url
          labels(first: 10) {
            nodes {
              name
            }
          }
        }
      }
    }
  }
`;

  try {
    const response = await axios.post('https://api.github.com/graphql?{Date.now()}', { query }, {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Tinos3-App'
      }
    });
    
   return (response.data.data.repository.issues.nodes || [])
    .map(node => ({
        slug: node.number.toString(),
        number: node.number,
        title: node.title,
        date: new Date(node.createdAt),
        updatedAt: new Date(node.updatedAt),
        summary: node.bodyText,
        state: node.state,
        url: node.url,
        labels: node.labels.nodes.map(label => label.name),
        source: 'GitHub'
    }));
    } catch (e) {
        console.error("GitHub search failed due to following error:", e.message);
        return [];
    }
}

export default async function NewsIndex() {
  // Haetaan rinnakkain molemmista lähteistä
  const [githubPosts] = await Promise.all([ getGithubPosts()]);
  
  // Yhdistetään ja järjestetään päivämäärän mukaan (uusin ensin)
  const allPosts = [...githubPosts].sort((a, b) => b.date - a.date);

  return (
    <div className="max-w-5xl">
      <header className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-lime-300">Community backlog</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Open issues</h1>
        <p className="mt-4 leading-7 text-zinc-400">Follow bug reports, ideas, and active work from the project repository.</p>
      </header>
      <div className="space-y-3">
        {allPosts.map((post) => {
          const proposal = getProposalForIssue(post.number);

          return (
            <article key={post.slug} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-zinc-600 hover:bg-zinc-900 sm:p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-zinc-500">{post.date.toLocaleDateString('fi-FI')}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">{post.source}</span>
              </div>
              <h2 className="text-xl font-semibold mt-1 mb-2">
                <Link href={`/issues/${post.slug}`} className="text-white hover:text-cyan-200">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-zinc-400 line-clamp-2">{post.summary}</p>
              {proposal && (
                <Link
                  href={`/proposals?proposal=${encodeURIComponent(proposal.id)}`}
                  className="mt-4 inline-block text-sm font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                >
                  View proposal: {proposal.id}
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
