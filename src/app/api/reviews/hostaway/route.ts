import { NextRequest, NextResponse } from 'next/server';
import { HostawayApiResponse, HostawayReview, NormalizedReview } from '@/types/review';

// Simple translation function with fallback manual translations
async function translateText(text: string, targetLang: string = 'en'): Promise<string> {
  // Manual translations for demo purposes (in a real app, you'd use a proper translation service)
  const manualTranslations: Record<string, string> = {
    "¡Excelente apartamento! La ubicación es perfecta, muy cerca del metro y de muchos restaurantes. El apartamento estaba muy limpio y bien equipado. El anfitrión fue muy amable y nos ayudó con todas nuestras preguntas.": 
      "Excellent apartment! The location is perfect, very close to the metro and many restaurants. The apartment was very clean and well equipped. The host was very kind and helped us with all our questions.",
    
    "Muy buena experiencia en general. El apartamento tiene una vista increíble de Londres y está decorado con mucho gusto. Solo tuvimos un pequeño problema con el aire acondicionado, pero se solucionó rápidamente.":
      "Very good experience overall. The apartment has an incredible view of London and is tastefully decorated. We only had a small problem with the air conditioning, but it was solved quickly.",
    
    "No puedo estar más contenta con nuestra estancia. El apartamento superó todas nuestras expectativas. La cocina está completamente equipada, las camas son muy cómodas y la zona es fantástica para explorar Londres. ¡Definitivamente volveremos!":
      "I couldn't be happier with our stay. The apartment exceeded all our expectations. The kitchen is fully equipped, the beds are very comfortable and the area is fantastic for exploring London. We will definitely be back!",
    
    "El apartamento está bien, pero esperábamos un poco más por el precio. La ubicación es buena y el check-in fue fácil, pero había algunos detalles de limpieza que podrían mejorar.":
      "The apartment is fine, but we expected a bit more for the price. The location is good and check-in was easy, but there were some cleaning details that could improve.",
    
    "Excellent séjour dans cet appartement magnifique! L'emplacement est parfait, très proche du métro et de nombreux restaurants. L'appartement était très propre et bien équipé. L'hôte était très aimable et nous a aidés avec toutes nos questions.":
      "Excellent stay in this beautiful apartment! The location is perfect, very close to the metro and many restaurants. The apartment was very clean and well equipped. The host was very kind and helped us with all our questions.",
      
    "Très bonne expérience dans l'ensemble. L'appartement a une vue incroyable sur Londres et est décoré avec beaucoup de goût. Nous avons seulement eu un petit problème avec la climatisation, mais il a été résolu rapidement.":
      "Very good experience overall. The apartment has an incredible view of London and is tastefully decorated. We only had a small problem with the air conditioning, but it was solved quickly."
  };

  // Check if we have a manual translation
  if (manualTranslations[text]) {
    return manualTranslations[text];
  }

  // Try LibreTranslate API as backup
  try {
    const response = await fetch('https://libretranslate.de/translate', {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        source: 'auto',
        target: targetLang,
        format: 'text'
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (response.ok) {
      const data = await response.json();
      return data.translatedText || text;
    }
  } catch (error) {
    console.warn('Translation failed, using original text:', error);
  }
  
  // Fallback: return original text if translation fails
  return text;
}

// Detect if text is likely in Spanish or French (simple heuristic)
function isSpanish(text: string): boolean {
  const spanishWords = ['el', 'la', 'es', 'muy', 'con', 'en', 'que', 'por', 'para', 'una', 'un', 'de', 'del', 'al', 'y', 'o', 'pero', 'también', 'está', 'son', 'tiene', 'fue', 'excelente', 'bueno', 'malo'];
  const words = text.toLowerCase().split(' ');
  const spanishWordCount = words.filter(word => spanishWords.includes(word)).length;
  return spanishWordCount >= 2 || text.includes('ñ') || text.includes('¿') || text.includes('¡');
}

function isFrench(text: string): boolean {
  const frenchWords = ['le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'est', 'sont', 'avec', 'dans', 'pour', 'sur', 'très', 'bien', 'bon', 'excellent', 'merci', 'beaucoup'];
  const words = text.toLowerCase().split(' ');
  const frenchWordCount = words.filter(word => frenchWords.includes(word)).length;
  return frenchWordCount >= 2 || text.includes('à') || text.includes('é') || text.includes('è') || text.includes('ç');
}

// Hostaway API credentials
const HOSTAWAY_API_KEY = 'f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152';

// Mock data for when the sandbox API returns no reviews
const MOCK_REVIEWS = [
  {
    id: 7453,
    type: "host-to-guest",
    status: "published",
    rating: null,
    publicReview: "Shane and family are wonderful! Would definitely host again :)",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "respect_house_rules", rating: 10 }
    ],
    submittedAt: "2020-08-21 22:45:14",
    guestName: "Shane Finkelstein",
    listingName: "2B N1 A - 29 Shoreditch Heights"
  },
  {
    id: 7454,
    type: "guest-to-host",
    status: "published",
    rating: 9,
    publicReview: "Amazing property in the heart of Shoreditch. Clean, modern, and perfectly located. Host was very responsive and helpful throughout our stay.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "location", rating: 10 },
      { category: "value", rating: 8 },
      { category: "communication", rating: 10 }
    ],
    submittedAt: "2024-07-15 14:30:22",
    guestName: "Emma Thompson",
    listingName: "2B N1 A - 29 Shoreditch Heights"
  },
  {
    id: 7455,
    type: "guest-to-host",
    status: "published",
    rating: 8,
    publicReview: "Great stay! The apartment was exactly as described and very comfortable. Would recommend to anyone visiting London.",
    reviewCategory: [
      { category: "cleanliness", rating: 8 },
      { category: "location", rating: 9 },
      { category: "value", rating: 7 },
      { category: "accuracy", rating: 9 }
    ],
    submittedAt: "2024-06-28 09:15:45",
    guestName: "Marcus Johnson",
    listingName: "1B S2 B - 15 Canary Wharf Tower"
  },
  {
    id: 7456,
    type: "guest-to-host",
    status: "published",
    rating: 10,
    publicReview: "Exceptional experience! The property exceeded our expectations. Everything was spotless and the location couldn't be better.",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "location", rating: 10 },
      { category: "value", rating: 9 },
      { category: "communication", rating: 10 },
      { category: "accuracy", rating: 10 }
    ],
    submittedAt: "2024-08-01 16:22:11",
    guestName: "Sarah Williams",
    listingName: "3B W1 C - 42 Notting Hill Gate"
  },
  {
    id: 7457,
    type: "guest-to-host",
    status: "pending",
    rating: 6,
    publicReview: "The apartment was okay but had some maintenance issues. The shower pressure was poor and the WiFi was spotty.",
    reviewCategory: [
      { category: "cleanliness", rating: 7 },
      { category: "location", rating: 8 },
      { category: "value", rating: 5 },
      { category: "communication", rating: 8 }
    ],
    submittedAt: "2024-07-30 11:45:33",
    guestName: "David Chen",
    listingName: "1B S2 B - 15 Canary Wharf Tower"
  },
  // Spanish reviews to be auto-translated
  {
    id: 7458,
    type: "guest-to-host",
    status: "published",
    rating: 9,
    publicReview: "¡Excelente apartamento! La ubicación es perfecta, muy cerca del metro y de muchos restaurantes. El apartamento estaba muy limpio y bien equipado. El anfitrión fue muy amable y nos ayudó con todas nuestras preguntas.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "location", rating: 10 },
      { category: "value", rating: 8 },
      { category: "communication", rating: 9 }
    ],
    submittedAt: "2024-07-20 13:15:30",
    guestName: "María García",
    listingName: "2B N1 A - 29 Shoreditch Heights"
  },
  {
    id: 7459,
    type: "guest-to-host",
    status: "published",
    rating: 8,
    publicReview: "Muy buena experiencia en general. El apartamento tiene una vista increíble de Londres y está decorado con mucho gusto. Solo tuvimos un pequeño problema con el aire acondicionado, pero se solucionó rápidamente.",
    reviewCategory: [
      { category: "cleanliness", rating: 8 },
      { category: "location", rating: 9 },
      { category: "value", rating: 7 },
      { category: "accuracy", rating: 8 },
      { category: "communication", rating: 9 }
    ],
    submittedAt: "2024-06-15 18:45:12",
    guestName: "Carlos Rodríguez",
    listingName: "1B S2 B - 15 Canary Wharf Tower"
  },
  {
    id: 7460,
    type: "guest-to-host",
    status: "published",
    rating: 10,
    publicReview: "No puedo estar más contenta con nuestra estancia. El apartamento superó todas nuestras expectativas. La cocina está completamente equipada, las camas son muy cómodas y la zona es fantástica para explorar Londres. ¡Definitivamente volveremos!",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "location", rating: 10 },
      { category: "value", rating: 9 },
      { category: "communication", rating: 10 },
      { category: "accuracy", rating: 10 }
    ],
    submittedAt: "2024-08-05 20:30:45",
    guestName: "Isabel Martínez",
    listingName: "3B W1 C - 42 Notting Hill Gate"
  },
  {
    id: 7461,
    type: "guest-to-host",
    status: "pending",
    rating: 7,
    publicReview: "El apartamento está bien, pero esperábamos un poco más por el precio. La ubicación es buena y el check-in fue fácil, pero había algunos detalles de limpieza que podrían mejorar.",
    reviewCategory: [
      { category: "cleanliness", rating: 6 },
      { category: "location", rating: 8 },
      { category: "value", rating: 6 },
      { category: "communication", rating: 8 }
    ],
    submittedAt: "2024-07-25 10:20:18",
    guestName: "Ana López",
    listingName: "3B W1 C - 42 Notting Hill Gate"
  },
  // French reviews to be auto-translated
  {
    id: 7462,
    type: "guest-to-host",
    status: "published",
    rating: 9,
    publicReview: "Excellent séjour dans cet appartement magnifique! L'emplacement est parfait, très proche du métro et de nombreux restaurants. L'appartement était très propre et bien équipé. L'hôte était très aimable et nous a aidés avec toutes nos questions.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "location", rating: 10 },
      { category: "value", rating: 8 },
      { category: "communication", rating: 9 }
    ],
    submittedAt: "2024-06-10 14:30:25",
    guestName: "Pierre Dubois",
    listingName: "2B N1 A - 29 Shoreditch Heights"
  },
  {
    id: 7463,
    type: "guest-to-host",
    status: "published",
    rating: 8,
    publicReview: "Très bonne expérience dans l'ensemble. L'appartement a une vue incroyable sur Londres et est décoré avec beaucoup de goût. Nous avons seulement eu un petit problème avec la climatisation, mais il a été résolu rapidement.",
    reviewCategory: [
      { category: "cleanliness", rating: 8 },
      { category: "location", rating: 9 },
      { category: "value", rating: 7 },
      { category: "accuracy", rating: 8 },
      { category: "communication", rating: 9 }
    ],
    submittedAt: "2024-08-03 11:45:18",
    guestName: "Sophie Martin",
    listingName: "1B S2 B - 15 Canary Wharf Tower"
  }
];

async function normalizeHostawayReview(review: HostawayReview): Promise<NormalizedReview> {
  // Calculate overall rating from categories if not provided
  const overallRating = review.rating || 
    (review.reviewCategory.length > 0 
      ? Math.round(review.reviewCategory.reduce((sum: number, cat: { category: string; rating: number }) => sum + cat.rating, 0) / review.reviewCategory.length)
      : null
    );

  // Check if review text needs translation
  let reviewText = review.publicReview;
  let originalLanguage = 'en';
  
  if (reviewText && isSpanish(reviewText)) {
    originalLanguage = 'es';
    try {
      reviewText = await translateText(reviewText, 'en');
    } catch (error) {
      console.warn('Translation failed for review', review.id, error);
      // Keep original text if translation fails
    }
  } else if (reviewText && isFrench(reviewText)) {
    originalLanguage = 'fr';
    try {
      reviewText = await translateText(reviewText, 'en');
    } catch (error) {
      console.warn('Translation failed for review', review.id, error);
      // Keep original text if translation fails
    }
  }

  return {
    id: review.id,
    type: review.type as 'host-to-guest' | 'guest-to-host',
    status: review.status as 'published' | 'pending' | 'draft',
    overallRating,
    reviewText,
    originalText: originalLanguage !== 'en' ? review.publicReview : undefined,
    originalLanguage,
    categories: review.reviewCategory.map((cat: { category: string; rating: number }) => ({
      category: cat.category,
      rating: cat.rating
    })),
    submittedAt: new Date(review.submittedAt),
    guestName: review.guestName,
    propertyName: review.listingName,
    channel: 'hostaway',
    isApproved: review.status === 'published',
    isSelected: review.status === 'published' && [7454, 7456, 7455, 7458, 7459, 7460, 7462].includes(review.id) // Select some published reviews for demo
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const useMock = searchParams.get('mock') === 'true';

    let reviews: any[] = [];

    if (useMock) {
      // Use mock data
      reviews = MOCK_REVIEWS;
    } else {
      // Try to fetch from Hostaway API
      try {
        const response = await fetch('https://api.hostaway.com/v1/reviews', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${HOSTAWAY_API_KEY}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          console.warn('Hostaway API request failed, falling back to mock data');
          reviews = MOCK_REVIEWS;
        } else {
          const data: HostawayApiResponse = await response.json();
          reviews = data.result || [];
          
          // If no reviews from API, use mock data
          if (reviews.length === 0) {
            console.info('No reviews returned from Hostaway API, using mock data');
            reviews = MOCK_REVIEWS;
          }
        }
      } catch (error) {
        console.error('Error fetching from Hostaway API:', error);
        console.info('Falling back to mock data');
        reviews = MOCK_REVIEWS;
      }
    }

    // Normalize the reviews (handle async translation)
    const normalizedReviews: NormalizedReview[] = await Promise.all(
      reviews.map(normalizeHostawayReview)
    );

    // Apply filters if provided
    const ratingFilter = searchParams.get('rating');
    const categoryFilter = searchParams.get('category');
    const statusFilter = searchParams.get('status');

    let filteredReviews = normalizedReviews;

    if (ratingFilter) {
      const minRating = parseInt(ratingFilter);
      filteredReviews = filteredReviews.filter(review => 
        review.overallRating && review.overallRating >= minRating
      );
    }

    if (categoryFilter) {
      filteredReviews = filteredReviews.filter(review =>
        review.categories.some(cat => cat.category === categoryFilter)
      );
    }

    if (statusFilter) {
      filteredReviews = filteredReviews.filter(review => review.status === statusFilter);
    }

    // Sort by date (newest first) by default
    filteredReviews.sort((a, b) => {
      const aTime = a.submittedAt instanceof Date ? a.submittedAt.getTime() : new Date(a.submittedAt).getTime();
      const bTime = b.submittedAt instanceof Date ? b.submittedAt.getTime() : new Date(b.submittedAt).getTime();
      return bTime - aTime;
    });

    return NextResponse.json({
      success: true,
      data: filteredReviews,
      total: filteredReviews.length,
      source: useMock || reviews === MOCK_REVIEWS ? 'mock' : 'hostaway'
    });

  } catch (error) {
    console.error('Error in /api/reviews/hostaway:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch reviews',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
