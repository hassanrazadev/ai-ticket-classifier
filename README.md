# AI-Ticket-Classifier
A Next.js based tool for ticket classification using natural language processing techniques.
This project uses a pre-trained LLMs to classify customer support tickets into different categories such as Billing, Technical, General Inquiry, Complaint, and Feature Request.
See Preview [here](#preview)

## Built With
- Next.js (Typescript)
- OpenRouter (free tier)
- TailwindCSS

## Features
- Automatic customer support ticket classification
- Assigning priority levels to tickets
- Estimated resolution time
- Suggested a one-line response for support agents

## Setup
1. Clone the repository
2. Install dependencies
    - `npm install` (or `yarn install` or `pnpm install`)
3. Configure environment variables
    - Create a `.env.local` file in the root directory
    - Add the following environment variables:
      - `OPENROUTER_API_KEY`: Your OpenRouter API key
      - `OPENROUTER_MODEL`: Choose a fee model from [OpenRouter](https://openrouter.ai/models?max_price=0&output_modalities=text)
      - `GEMINI_API_KEY`: Your Gemini API key (if you want to use Gemini as the default model)
      - `GEMINI_MODEL`: You can choose a model from [Gemini](https://aistudio.google.com/)
4. Run the application
5. If the `GEMINI_API_KEY` and `GEMINI_MODEL` environment variables are not set, the application will use the `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` environment variables as a fallback option.
```bash
git clone https://github.com/hassanrazadev/ai-ticket-classifier.git
cd ai-ticket-classifier
npm install
npm run dev
```

## Usage
1. Open your browser and navigate to `http://localhost:3000`
2. Upload a customer support ticket
3. View the classification results

## Preview
<img src="public/preview4.png" alt="Preview Image 4">
<img src="public/preview1.png" alt="Preview Image 1">
<img src="public/preview2.png" alt="Preview Image 2">
<img src="public/preview3.png" alt="Preview Image 3">


## Contributing
1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request
