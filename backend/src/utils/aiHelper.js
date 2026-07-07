import Product from '../models/Product.js';

/**
 * Recommend products based on browsing/view history categories and price brackets.
 */
export const getRecommendations = async (viewedProductIds) => {
  try {
    if (!viewedProductIds || viewedProductIds.length === 0) {
      // Return top-rated / best-sellers as a default recommendation
      return await Product.find({ isBestSeller: true }).limit(5);
    }

    const viewedProducts = await Product.find({ _id: { $in: viewedProductIds } });
    if (viewedProducts.length === 0) {
      return await Product.find({ isBestSeller: true }).limit(5);
    }

    const categories = viewedProducts.map(p => p.category);
    const avgPrice = viewedProducts.reduce((sum, p) => sum + p.price, 0) / viewedProducts.length;

    // Find products in similar categories and close price ranges, excluding already viewed ones
    const recommendations = await Product.find({
      _id: { $nin: viewedProductIds },
      $or: [
        { category: { $in: categories } },
        { price: { $gte: avgPrice * 0.7, $lte: avgPrice * 1.3 } }
      ]
    }).limit(6);

    return recommendations.length > 0 ? recommendations : await Product.find().limit(6);
  } catch (error) {
    console.error('Error fetching AI recommendations:', error);
    return [];
  }
};

/**
 * AI Shopping Assistant integration using Google Gemini API.
 */
export const answerShoppingQuery = async (query, chatHistory = []) => {
  const apiKey = process.env.GEMINI_API_KEY;

  // Retrieve list of products to ground the AI assistant in our active catalog
  const products = await Product.find().select('title price category brand stock');
  const catalogSummary = products.map(p => 
    `- Name: "${p.title}", Category: "${p.category}", Brand: "${p.brand}", Price: $${p.price}, Stock: ${p.variants.reduce((sum, v) => sum + v.stock, 0)} items`
  ).join('\n');

  const systemPrompt = `You are the ShopSphere AI Shopping Assistant. Your goal is to guide clients on products, recommend matching options from our catalog, and answer questions.
Here is our current store catalog:
${catalogSummary}

Rules:
1. Try to recommend products ONLY from the list above.
2. Be polite, concise, and helpful.
3. If the user asks for a category not present, state that we don't carry it yet but suggest close alternatives.`;

  if (!apiKey || apiKey === 'your_gemini_api_key') {
    // Return standard heuristics answer if API key is not configured
    const matching = products.filter(p => 
      p.title.toLowerCase().includes(query.toLowerCase()) || 
      p.brand.toLowerCase().includes(query.toLowerCase())
    );
    if (matching.length > 0) {
      return `Based on our current stock, we recommend the ${matching[0].title} for $${matching[0].price}. Feel free to add it to your cart!`;
    }
    return "Hello! I am your ShopSphere Assistant. Please search for clothes, electronics, or other active category items in our Catalog.";
  }

  try {
    // Calling Google Gemini REST API using fetch (Node fetch is standard in modern Node 18+)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Question: ${query}` }] }
          ]
        })
      }
    );
    const data = await response.json();
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      return data.candidates[0].content.parts[0].text;
    }
    return "I'm having trouble analyzing the catalog right now. Can I help you browse items manually?";
  } catch (error) {
    console.error('Gemini API call failed, using heuristic fallback:', error);
    return "I'm ready to help! Try asking about specific brands or catalog items in our shop.";
  }
};
