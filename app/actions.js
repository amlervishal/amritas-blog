'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

const cleanId = (id) => (typeof id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(id) ? id : null)

// Called from Comments after a comment is saved. Refreshes that post's page only;
// the home page strip ("Readers write") catches up with its daily refresh (owner decision, 30 Dec 2026).
export async function revalidateComments(postId) {
  const id = cleanId(postId)
  if (id) revalidateTag(`comments-${id}`)
}

// Called from CreatePost / EditPost after a write so the cached pages update immediately.
// Only purges caches (no data is read or written here), so it is safe to expose.
export async function revalidateSite(postId) {
  const id = cleanId(postId)
  revalidateTag('posts')
  revalidateTag('comments-latest')
  if (id) {
    revalidateTag(`post-${id}`)
    revalidateTag(`comments-${id}`)
  }
  revalidatePath('/')
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')
  if (id) revalidatePath(`/post/${id}`)
}
