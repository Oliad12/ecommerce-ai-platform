
import HeroSection from '@/components/HeroSection'
import { sanityFetch } from '@/sanity/lib/live'

export default async function page() {
  const categories = await sanityFetch({
    query: '*[_type == "category"]',
  });
  console.log(categories);
  return (
    <div className='flex flex-col items-center justify-center gap-8 py-16 px-4 mr-4 text-center w-full'>
      <HeroSection />
    </div>
  )
}
