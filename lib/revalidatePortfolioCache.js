import { revalidatePath } from 'next/cache';

export default function revalidatePortfolioCache() {
  revalidatePath('/', 'layout');
}
