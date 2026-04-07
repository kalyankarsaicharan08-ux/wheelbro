import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface AiRecommendationRequest {
  vehicleType: 'bike' | 'car';
  engineCC?: string;
  category: string;
  minBudget: number;
  maxBudget: number;
  preferences?: string;
}

export interface AiRecommendation {
  id: string;
  name: string;
  type: 'bike' | 'car';
  category: string;
  price: string;
  specs: string;
  image: string;
  matchScore: number;
  reasoning: string;
}

@Injectable({
  providedIn: 'root'
})
export class AiService {
  // For demo purposes, using mock data. Replace with actual API calls
  private openaiApiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your actual key
  private openaiUrl = 'https://api.openai.com/v1/chat/completions';

  constructor(private http: HttpClient) {}

  getRecommendations(request: AiRecommendationRequest): Observable<AiRecommendation[]> {
    // For production, uncomment the OpenAI API call below
    // return this.getOpenAiRecommendations(request);

    // For demo, return mock recommendations
    return of(this.getMockRecommendations(request));
  }

  private getOpenAiRecommendations(request: AiRecommendationRequest): Observable<AiRecommendation[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.openaiApiKey}`
    });

    const prompt = this.buildPrompt(request);

    const body = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert vehicle recommendation AI. Based on user preferences, recommend 2-3 vehicles with detailed reasoning.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7
    };

    return this.http.post<any>(this.openaiUrl, body, { headers }).pipe(
      map(response => this.parseAiResponse(response, request)),
      catchError(error => {
        console.error('AI API error:', error);
        return of(this.getMockRecommendations(request));
      })
    );
  }

  private buildPrompt(request: AiRecommendationRequest): string {
    let prompt = `Recommend ${request.vehicleType === 'bike' ? 'motorcycles' : 'cars'} for a user with the following preferences:\n\n`;

    if (request.vehicleType === 'bike' && request.engineCC) {
      prompt += `Engine Capacity: ${request.engineCC}cc\n`;
    }

    prompt += `Category: ${request.category}\n`;
    prompt += `Budget: ₹${request.minBudget} - ${request.maxBudget} lakh\n`;

    if (request.preferences) {
      prompt += `Additional preferences: ${request.preferences}\n`;
    }

    prompt += `\nPlease provide 2-3 specific vehicle recommendations with:\n`;
    prompt += `- Vehicle name and brand\n`;
    prompt += `- Key specifications\n`;
    prompt += `- Price (in lakh)\n`;
    prompt += `- Why it matches their preferences (detailed reasoning)\n`;
    prompt += `- Match score (percentage)\n\n`;
    prompt += `Format as JSON array with objects containing: name, specs, price, reasoning, matchScore`;

    return prompt;
  }

  private parseAiResponse(response: any, request: AiRecommendationRequest): AiRecommendation[] {
    try {
      const content = response.choices[0].message.content;
      const recommendations = JSON.parse(content);

      return recommendations.map((rec: any, index: number) => ({
        id: `ai-${index + 1}`,
        name: rec.name,
        type: request.vehicleType,
        category: request.category,
        price: rec.price,
        specs: rec.specs,
        image: this.getVehicleImage(rec.name),
        matchScore: rec.matchScore,
        reasoning: rec.reasoning
      }));
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return this.getMockRecommendations(request);
    }
  }

  async getRecommendation(prompt: string): Promise<string> {
    // For demo purposes, return mock response. Replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.getMockComparisonResponse(prompt));
      }, 2000); // Simulate API delay
    });

    // For production, uncomment the OpenAI API call below
    /*
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.openaiApiKey}`
    });

    const body = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert vehicle comparison AI. Provide detailed, balanced comparisons of vehicles.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.7
    };

    try {
      const response = await this.http.post<any>(this.openaiUrl, body, { headers }).toPromise();
      return response.choices[0].message.content;
    } catch (error) {
      console.error('AI API error:', error);
      return this.getMockComparisonResponse(prompt);
    }
    */
  }

  private getMockComparisonResponse(prompt: string): string {
    // Mock AI response for vehicle comparison
    return `## AI Vehicle Comparison Analysis

### Performance Comparison:
- **Engine & Power**: Both vehicles offer competitive performance in their segments. The higher displacement model provides better low-end torque for city riding, while the sportier option excels in mid-range power for highway cruising.

### Fuel Efficiency:
- **Mileage**: Expect similar real-world mileage of 35-45 kmpl depending on riding conditions. The commuter-focused model might edge out slightly in city traffic.

### Build Quality & Features:
- **Technology**: Modern features like digital instrument clusters, LED lighting, and smartphone connectivity are standard on both.
- **Safety**: Both include ABS, but check for additional safety features like cornering ABS or traction control.

### Value for Money:
- **Price vs Features**: Both offer excellent value, but consider your primary use case. For city commuting with occasional highway trips, the more affordable option provides better value.

### Recommendations:
🏙️ **City Commuter**: Choose the more affordable model for daily city riding with good comfort and fuel efficiency.

🛣️ **Highway Cruiser**: Opt for the premium model if you frequently ride on highways or want more power and features.

🚀 **Sport Rider**: Both work well, but the sportier model will provide more engaging riding dynamics.

**Final Verdict**: Both are excellent choices. Go with the one that best matches your budget and primary riding needs. Test ride both to feel the difference in ergonomics and power delivery.`;
  }

  private getMockRecommendations(request: AiRecommendationRequest): AiRecommendation[] {
    const mockRecommendations: AiRecommendation[] = [];

    if (request.vehicleType === 'bike') {
      if (request.category === 'Cruiser') {
        mockRecommendations.push({
          id: '1',
          name: 'Royal Enfield Hunter 350',
          type: 'bike',
          category: 'Cruiser',
          price: '1.50',
          specs: '350cc • 20.2 bhp • Cruiser',
          image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
          matchScore: 95,
          reasoning: 'Perfect match for your cruiser preference with excellent build quality and classic design.'
        });
      }

      if (request.category === 'Racing' || request.category === 'Normal/Commuter') {
        mockRecommendations.push({
          id: '2',
          name: 'KTM 390 Duke',
          type: 'bike',
          category: 'Racing',
          price: '3.11',
          specs: '373cc • 43.5 bhp • Naked',
          image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
          matchScore: 88,
          reasoning: 'High-performance bike that matches your budget and delivers excellent handling.'
        });
      }
    } else {
      if (request.category === 'SUV') {
        mockRecommendations.push({
          id: '3',
          name: 'Tata Nexon EV',
          type: 'car',
          category: 'SUV',
          price: '14.99',
          specs: 'Electric • 40.5 kWh • SUV',
          image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop',
          matchScore: 92,
          reasoning: 'Modern electric SUV with great range and advanced features within your budget.'
        });

        mockRecommendations.push({
          id: '4',
          name: 'Mahindra XUV700',
          type: 'car',
          category: 'SUV',
          price: '13.99',
          specs: '1997cc • 200 PS • SUV',
          image: 'https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800&auto=format&fit=crop',
          matchScore: 85,
          reasoning: 'Spacious and powerful SUV with excellent safety features and comfort.'
        });
      }
    }

    // Filter by budget
    const filtered = mockRecommendations.filter(rec => {
      const price = parseFloat(rec.price);
      return price >= request.minBudget && price <= request.maxBudget;
    });

    return filtered.slice(0, 3); // Return up to 3 recommendations
  }

  private getVehicleImage(vehicleName: string): string {
    // Return appropriate image based on vehicle name
    const imageMap: { [key: string]: string } = {
      'Royal Enfield Hunter 350': 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
      'KTM 390 Duke': 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
      'Tata Nexon EV': 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop',
      'Mahindra XUV700': 'https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800&auto=format&fit=crop'
    };

    return imageMap[vehicleName] || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop';
  }
}