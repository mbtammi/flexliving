# Google Reviews Setup Guide for Flex Living

## ✅ Step 1: API Key Configuration (COMPLETE)
Your Google Places API key is already configured in `.env.local`

## 🎯 Step 2: Find Your Properties on Google

### Option A: Use the Search Endpoint
Test if your properties are on Google Maps:

```bash
# Search for your properties
curl "http://localhost:3002/api/places/search?query=29+Shoreditch+Heights+London"
curl "http://localhost:3002/api/places/search?query=42+Notting+Hill+Gate+London"
curl "http://localhost:3002/api/places/search?query=15+Canary+Wharf+Tower+London"
```

### Option B: Manual Google Maps Search
1. Go to Google Maps
2. Search for your property addresses
3. Copy the Place ID from the URL or use Google's Place ID Finder

## 🔧 Step 3: Get Reviews for Specific Properties

Once you have Place IDs, test getting reviews:

```bash
# Test with a specific Place ID
curl "http://localhost:3002/api/reviews/google?place_id=YOUR_PLACE_ID"
```

## 📋 Step 4: Configure Property Mapping

Create a mapping file for your properties:

```javascript
// Add to your codebase
const PROPERTY_PLACE_IDS = {
  "2B N1 A - 29 Shoreditch Heights": "ChIJ...", // Google Place ID
  "3B W1 C - 42 Notting Hill Gate": "ChIJ...",
  "1B S2 B - 15 Canary Wharf Tower": "ChIJ..."
};
```

## 🚀 Step 5: Update Dashboard

Your dashboard will automatically show Google reviews once Place IDs are configured.

## ⚠️ Important Notes

1. **Google Reviews Limitations**:
   - Only 5 most recent reviews per location
   - Reviews might not be available for all properties
   - API quotas apply

2. **Property Requirements**:
   - Properties must be registered on Google Maps
   - Must have customer-facing presence
   - Reviews must be publicly visible

3. **Alternative Approach**:
   - If properties aren't on Google Maps individually
   - Consider reviews for the building/area
   - Focus on Hostaway reviews as primary source

## 🔄 Current Status

- ✅ Google Places API key configured
- ✅ Search endpoint working
- ✅ Review fetching endpoint ready
- 🔄 Property Place ID mapping needed
- 🔄 Testing with real property data

## Next Steps

1. Search for your properties using the search endpoint
2. Find their Google Place IDs
3. Test getting reviews for each property
4. Update the combined endpoint to include your property mappings
