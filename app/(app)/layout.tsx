import { SanityLive } from "@/sanity/lib/live";
import { ClerkProvider } from "@clerk/nextjs";

export default function Layout ({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
     <main className='flex min-h-screen flex-col items-center justify-between p-24'> 
      {children}
    </main>
    <SanityLive />
    </ClerkProvider>
  )
}